import { useState } from "react";
import { Box, Flex, Input, Stack, type InputNumberProps } from "@kreattix/react-ui";
import { DemoCard } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "variant", options: ["outline", "filled", "ghost"], responsive: false },
      { key: "size", options: ["sm", "md", "lg"], responsive: false },
      { key: "radius", options: ["none", "sm", "md", "lg", "full"], responsive: false },
      { key: "fullWidth", options: [true, false], responsive: false },
      { key: "controls", options: [true, false], responsive: false },
      { key: "controlsPosition", options: ["start", "end", "split"], responsive: false },
    ],
  },
  {
    label: "Number",
    fields: [
      { key: "defaultValue", numeric: true, allowNegative: true, responsive: false },
      { key: "min", numeric: true, allowNegative: true, responsive: false },
      { key: "max", numeric: true, allowNegative: true, responsive: false },
      { key: "step", options: [0.01, 0.1, 1, 5, 10, "any"], responsive: false },
      { key: "smallStep", numeric: true, responsive: false },
      { key: "largeStep", numeric: true, responsive: false },
      { key: "precision", options: [0, 1, 2, 3, 4], responsive: false },
      { key: "locale", options: ["en-US", "en-IN", "de-DE", "fr-FR"], responsive: false },
      { key: "snapOnStep", options: [true, false], responsive: false },
      { key: "allowOutOfRange", options: [true, false], responsive: false },
      { key: "allowWheelScrub", options: [true, false], responsive: false },
    ],
  },
  {
    label: "Content",
    fields: [
      { key: "placeholder", text: true, responsive: false },
      { key: "prefix", text: true, responsive: false },
      { key: "suffix", text: true, responsive: false },
    ],
  },
  {
    label: "State",
    fields: [
      { key: "error", options: [true, false], responsive: false },
      { key: "success", options: [true, false], responsive: false },
      { key: "disabled", options: [true, false], responsive: false },
      { key: "readOnly", options: [true, false], responsive: false },
      { key: "required", options: [true, false], responsive: false },
    ],
  },
];

const PROPS: readonly PropRow[] = [
  ["value", "number | null", "Unset", "Controlled numeric value; null represents empty."],
  ["defaultValue", "number", "Unset", "Initial uncontrolled value."],
  [
    "onChange",
    "(value: number | null) => void",
    "Unset",
    "Receives the parsed number or null; integrates with Form.Item.",
  ],
  [
    "onCommit",
    "(value: number | null) => void",
    "Unset",
    "Reports the committed value after typing/blur or a completed step interaction.",
  ],
  ["min", "number", "Unset", "Lower bound. Direct entry is clamped by default."],
  ["max", "number", "Unset", "Upper bound; stepper stops at max."],
  [
    "step",
    "number | 'any'",
    "1",
    "Step for buttons/arrows. 'any' disables native step validation.",
  ],
  ["smallStep", "number", "0.1", "Step when Alt is held."],
  ["largeStep", "number", "10", "Step when Shift is held."],
  ["snapOnStep", "boolean", "false", "Snap stepping interactions to the step grid."],
  [
    "allowOutOfRange",
    "boolean",
    "false",
    "Allow typed values outside min/max for native range validation; stepping still clamps.",
  ],
  ["allowWheelScrub", "boolean", "false", "Opt in to wheel stepping while the field is focused."],
  [
    "precision",
    "number",
    "Unset",
    "Fixed decimal places (0–20). Overrides fraction-digit options in format.",
  ],
  [
    "format",
    "Intl.NumberFormatOptions",
    "Unset",
    "Locale-aware formatting, e.g. currency or percent.",
  ],
  ["locale", "Intl.LocalesArgument", "Runtime locale", "Locale for parsing and formatting."],
  [
    "controls",
    "boolean",
    "true",
    "Display increment and decrement controls. Keyboard remains available when hidden.",
  ],
  [
    "controlsPosition",
    "'start' | 'end' | 'split'",
    "'end'",
    "Place both steppers at logical start or end, or place minus and plus on either side of the centered value.",
  ],
  ["variant", "'outline' | 'filled' | 'ghost'", "'outline'", "Shared Input appearance."],
  ["size", "'sm' | 'md' | 'lg'", "'md'", "Shared Input heights, 32/38/44px at default scale."],
  ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'", "Shared corner radius."],
  ["fullWidth", "boolean", "false", "Stretch to available container width."],
  ["prefix / suffix", "ReactNode", "Unset", "Content before or after the editable numeric value."],
  ["startIcon / endIcon", "ReactNode", "Unset", "Decorative icons before/after the field."],
  ["error", "boolean", "false", "Error styling with aria-invalid; takes priority over success."],
  ["success", "boolean", "false", "Success styling."],
  ["disabled / readOnly", "boolean", "false", "Native disabled or read-only behavior."],
  ["required", "boolean", "false", "Require a numeric value when submitting a form."],
  [
    "name / form",
    "string",
    "Unset",
    "Submit the raw numeric value in a native form; form can refer to an external form id.",
  ],
  ["placeholder", "string", "Unset", "Optional input hint."],
  [
    "id / aria-label",
    "string",
    "Unset",
    "Provide an accessible name directly or through a label and id.",
  ],
  ["className / style", "string / CSSProperties", "Unset", "Root styling."],
  [
    "classNames",
    "{ root?, input?, prefix?, suffix?, icon?, controls?, stepper? }",
    "Unset",
    "Custom classes for each part.",
  ],
  ["ref", "Ref<HTMLInputElement>", "Unset", "Reference to the visible editing input."],
];

const IMPORT = 'import { Input } from "@kreattix/react-ui";';
type Demo = { label: string; props: InputNumberProps };

function codeAttributes(props: InputNumberProps) {
  return Object.entries(props)
    .map(([key, value]) =>
      typeof value === "object" && value !== null
        ? key + "={" + JSON.stringify(value) + "}"
        : jsxProps({ [key]: value } as PlaygroundState),
    )
    .filter(Boolean)
    .join(" ");
}

function Examples({
  title,
  section,
  description,
  demos,
}: {
  title: string;
  section: string;
  description: string;
  demos: readonly Demo[];
}) {
  return (
    <section data-kx-input-number-section={section}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      <DemoCard label={title} description={description}>
        <Flex gap={4} wrap="wrap" align="start">
          {demos.map(({ label, props }) => (
            <Stack
              key={label}
              gap={1}
              style={{
                maxWidth: "100%",
                minWidth: 0,
                ...(props.fullWidth ? { width: "100%" } : {}),
              }}
            >
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                {label}
              </Box>
              <Input.Number {...props} aria-label={label} data-demo={label} />
            </Stack>
          ))}
        </Flex>
      </DemoCard>
      <ExampleCode
        code={[
          IMPORT,
          "",
          ...demos.map(
            ({ label, props }) =>
              "<Input.Number " + codeAttributes({ "aria-label": label, ...props }) + " />",
          ),
        ].join("\n")}
      />
    </section>
  );
}

function ControlledExample() {
  const [value, setValue] = useState<number | null>(null);
  const [committed, setCommitted] = useState<number | null>(null);
  return (
    <Stack gap={2}>
      <Input.Number
        aria-label="Controlled number"
        value={value}
        onChange={setValue}
        onCommit={setCommitted}
      />
      <Box color="muted" role="status">
        Value: {value ?? "empty"} · Committed: {committed ?? "empty"}
      </Box>
    </Stack>
  );
}

export function InputNumberPage() {
  const [reset, setReset] = useState(0);
  return (
    <Stack gap={8}>
      <LayoutPlayground
        name="InputNumber"
        groups={GROUPS}
        defaults={{}}
        labels={[]}
        description="Edit a numeric value, step with buttons or Arrow Up/Down, and use the controls to explore the API."
        renderPreview={(root) => (
          <Input.Number
            key={reset + ":" + String(root.defaultValue ?? "")}
            aria-label="Number playground"
            data-testid="input-number-playground-preview"
            {...(root as InputNumberProps)}
          />
        )}
        formatCode={(_, __, state) =>
          IMPORT +
          "\n\n<Input.Number " +
          jsxProps({ "aria-label": "Number playground", ...state }) +
          " />"
        }
        onReset={() => setReset((value) => value + 1)}
      />
      <Examples
        title="Basic"
        section="default"
        description="Empty by default. The step controls and keyboard arrows edit the same numeric value."
        demos={[{ label: "Number", props: {} }]}
      />
      <Examples
        title="Variants"
        section="variants"
        description="Change only the variant to compare shared Input surfaces."
        demos={[
          { label: "Outline", props: { variant: "outline" } },
          { label: "Filled", props: { variant: "filled" } },
          { label: "Ghost", props: { variant: "ghost" } },
        ]}
      />
      <Examples
        title="Sizes"
        section="sizes"
        description="Shared Input height and typography."
        demos={[
          { label: "Small", props: { size: "sm" } },
          { label: "Medium", props: { size: "md" } },
          { label: "Large", props: { size: "lg" } },
        ]}
      />
      <Examples
        title="Radius"
        section="radius"
        description="Compare corner radius."
        demos={["none", "sm", "md", "lg", "full"].map((radius) => ({
          label: radius,
          props: { radius: radius as InputNumberProps["radius"] },
        }))}
      />
      <Examples
        title="Bounds and stepping"
        section="bounds"
        description="Set min, max and step. Buttons stop at the bound. Alt uses smallStep, Shift uses largeStep; snapOnStep optionally snaps to the step grid."
        demos={[
          { label: "Minimum only", props: { min: 5 } },
          { label: "Maximum only", props: { max: 10 } },
          { label: "Bounded", props: { min: 0, max: 10 } },
          { label: "Step 5", props: { step: 5 } },
          { label: "Snap on step", props: { step: 0.5, snapOnStep: true } },
          { label: "Out-of-range validation", props: { min: 0, max: 10, allowOutOfRange: true } },
        ]}
      />
      <Examples
        title="Precision and formatting"
        section="format"
        description="Use locale-aware number formatting. The displayed string may be formatted, but onChange and native form submission use the raw numeric value. Use precision for fixed decimals."
        demos={[
          { label: "Two decimals", props: { precision: 2, defaultValue: 12.5, step: 0.01 } },
          {
            label: "Currency USD",
            props: {
              locale: "en-US",
              format: { style: "currency", currency: "USD" },
              defaultValue: 1234.5,
            },
          },
          { label: "German number", props: { locale: "de-DE", defaultValue: 1234.5 } },
          {
            label: "Percent",
            props: { format: { style: "percent" }, defaultValue: 0.25, step: 0.01 },
          },
        ]}
      />
      <Examples
        title="Controls and adornments"
        section="adornments"
        description="Choose end (default), start, or split controls. Start and end follow RTL direction. Hide controls when desired, or display units with prefix and suffix. Wheel stepping is opt-in."
        demos={[
          { label: "End controls", props: { controlsPosition: "end" } },
          { label: "Start controls", props: { controlsPosition: "start" } },
          { label: "RTL start controls", props: { controlsPosition: "start", dir: "rtl" } },
          { label: "Split controls", props: { controlsPosition: "split" } },
          { label: "No controls", props: { controls: false } },
          { label: "Currency prefix", props: { prefix: "$" } },
          { label: "Unit suffix", props: { suffix: "kg" } },
          { label: "Wheel step", props: { allowWheelScrub: true } },
        ]}
      />
      <Examples
        title="States"
        section="states"
        description="Disabled and read-only fields cannot be stepped. Error and success follow shared tokens."
        demos={[
          { label: "Disabled", props: { disabled: true } },
          { label: "Read only", props: { readOnly: true, defaultValue: 5 } },
          { label: "Error", props: { error: true } },
          { label: "Success", props: { success: true } },
        ]}
      />
      <Examples
        title="Full width"
        section="fullwidth"
        description="Use the available width of the container."
        demos={[{ label: "Full width", props: { fullWidth: true } }]}
      />
      <section data-kx-input-number-section="controlled">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Controlled value</h2>
        <DemoCard
          label="Controlled and committed value"
          description="onChange receives a number or null; onCommit reports the edited value when the interaction completes."
        >
          <ControlledExample />
        </DemoCard>
        <ExampleCode
          code={[
            'import { useState } from "react";',
            IMPORT,
            "",
            "function ControlledExample() {",
            "  const [value, setValue] = useState<number | null>(null);",
            "  const [committed, setCommitted] = useState<number | null>(null);",
            "  return (",
            "    <>",
            '      <Input.Number aria-label="Controlled number" value={value}',
            "        onChange={setValue} onCommit={setCommitted} />",
            '      <div role="status">Value: {value ?? "empty"} · Committed: {committed ?? "empty"}</div>',
            "    </>",
            "  );",
            "}",
          ].join("\n")}
        />
      </section>
      <PropsTable
        title="Input.Number props"
        rows={PROPS}
        description="Uses Base UI NumberField for locale-aware numeric editing, keyboard stepping and native numeric form submission. Specify min and step together for native step validation. This component uses JavaScript numbers, not arbitrary-precision decimal strings."
      />
    </Stack>
  );
}
