import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  ComponentDefaultsProvider,
  Flex,
  Form,
  Stack,
  type CheckboxProps,
} from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const SIZES = ["sm", "md", "lg"] as const;
const COLORS = ["primary", "success", "warning", "danger", "info", "neutral"] as const;
const CHECK_COLORS = ["default", "auto", "light", "dark"] as const;
const RADII = ["none", "sm", "md", "full"] as const;
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "size", options: SIZES },
      { key: "color", options: COLORS },
      { key: "checkColor", options: CHECK_COLORS },
      { key: "radius", options: RADII },
      { key: "label", text: true },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "State",
    fields: ["defaultChecked", "indeterminate", "disabled", "readOnly", "required", "error"].map(
      (key) => ({ key, options: [true, false], responsive: false }),
    ),
  },
  {
    label: "Native form",
    fields: [
      { key: "name", text: true },
      { key: "value", text: true },
      { key: "dir", options: ["ltr", "rtl"] },
      { key: "aria-label", text: true },
    ].map((field) => ({ ...field, responsive: false })),
  },
];
const PROPS: readonly PropRow[] = [
  ["checked", "boolean", "Unset", "Controlled checked state; owner must update on change."],
  ["defaultChecked", "boolean", "false", "Initial unchecked/checked state and native reset value."],
  [
    "onCheckedChange",
    "(checked: boolean) => void",
    "Unset",
    "Notifies when user requests a change.",
  ],
  ["indeterminate", "boolean", "false", "Show the mixed state; owner decides when it ends."],
  ["disabled", "boolean", "false", "Disable interaction and exclude from native submission."],
  [
    "readOnly",
    "boolean",
    "false",
    "Prevent state changes while preserving focus and form submission.",
  ],
  ["required", "boolean", "false", "Native form constraint; the box must be checked."],
  ["size", "'sm' | 'md' | 'lg'", "'md'", "Visible control and label size; minimum 24px target."],
  [
    "color",
    "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
    "'primary'",
    "Checked and mixed state accent.",
  ],
  [
    "checkColor",
    '"default" | "auto" | "light" | "dark"',
    "default",
    "Check and mixed glyph: theme-based white in light/black in dark, auto contrast, or fixed light/dark. Forced glyphs can reduce contrast.",
  ],
  ["radius", "'none' | 'sm' | 'md' | 'full'", "'sm'", "Shape of the visible control."],
  ["label", "ReactNode", "Unset", "Visible label; clicking its text toggles the checkbox."],
  ["error", "boolean", "false", "Error border and aria-invalid state."],
  ["name", "string", "Unset", "Native submitted field name."],
  ["value", "string", "'on'", "Value submitted when checked."],
  ["form", "string", "Unset", "ID of native owning form when outside it."],
  ["id", "string", "Generated", "Native checkbox input ID."],
  ["ref", "Ref<HTMLElement>", "Unset", "Ref to the focusable visible checkbox."],
  ["inputRef", "Ref<HTMLInputElement>", "Unset", "Ref to the native input."],
  [
    "aria-label / aria-labelledby",
    "string",
    "Unset",
    "Accessible name if a visible label is not provided.",
  ],
  ["aria-describedby", "string", "Unset", "Associate supplementary instructions."],
  ["className", "string", "Unset", "Wrapper class."],
  ["classNames", "{ root?, control?, indicator?, label? }", "Unset", "Styling slots."],
  ["style", "CSSProperties", "Unset", "Inline style of the visible control."],
  ["dir", "'ltr' | 'rtl' | 'auto'", "Inherited", "Logical label direction."],
];

function stateProps(state: PlaygroundState): CheckboxProps {
  return { "aria-label": "Checkbox playground", ...state } as CheckboxProps;
}
function CheckboxPlayground() {
  const [version, setVersion] = useState(0);
  return (
    <LayoutPlayground
      name="Checkbox"
      groups={GROUPS}
      defaults={{}}
      labels={[]}
      description="Interact with the actual unchecked component default. Only selected properties appear in JSX; Reset also resets the checkbox."
      onReset={() => setVersion((n) => n + 1)}
      renderPreview={(state) => (
        <Checkbox
          key={JSON.stringify([version, state.defaultChecked])}
          {...stateProps(state)}
          data-demo="playground"
        />
      )}
      formatCode={(_, __, state) =>
        'import { Checkbox } from "@kreattix/react-ui";\n\n<Checkbox ' +
        jsxProps({ "aria-label": "Checkbox playground", ...state }) +
        " />"
      }
    />
  );
}
type Example = { label: string; props: CheckboxProps };
function gallery(prop: "size" | "color" | "radius", values: readonly string[]): Example[] {
  return values.map((value) => ({
    label: value,
    props: { label: value, [prop]: value, ...(prop === "color" ? { defaultChecked: true } : {}) },
  }));
}
function Examples({
  title,
  hook,
  items,
  description,
}: {
  title: string;
  hook: string;
  items: Example[];
  description?: string;
}) {
  return (
    <section data-kx-checkbox-gallery={hook} style={{ overflowWrap: "anywhere" }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      {description && (
        <Box as="p" color="muted">
          {description}
        </Box>
      )}
      <div
        style={{
          ...appearanceGrid,
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 175px), 1fr))",
        }}
      >
        {items.map(({ label, props }) => (
          <DemoCard key={label} label={label}>
            <Checkbox {...props} data-demo={label} />
          </DemoCard>
        ))}
      </div>
      <ExampleCode
        code={items
          .map(({ props }) => "<Checkbox " + jsxProps(props as PlaygroundState) + " />")
          .join("\n")}
      />
    </section>
  );
}
function ControlledExample() {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      label="Controlled"
      checked={checked}
      onCheckedChange={setChecked}
      data-demo="controlled"
    />
  );
}
function NativeFormExample() {
  return (
    <form data-kx-checkbox-native>
      <Stack gap={3}>
        <Checkbox
          label="Subscribe"
          name="subscribe"
          value="yes"
          defaultChecked
          data-demo="native"
        />
        <Checkbox label="Required agreement" name="agreement" required data-demo="required" />
        <Flex gap={2}>
          <Button type="reset">Reset form</Button>
        </Flex>
      </Stack>
    </form>
  );
}
function FormExample() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Form
      initialValues={{ agreement: false }}
      onFinish={(values) => setSubmitted(values.agreement)}
    >
      <Form.Item name="agreement" valuePropName="checked">
        <Checkbox label="Form agreement" data-demo="form-item" />
      </Form.Item>
      <Button type="submit">Submit Form</Button>
      <output>{String(submitted)}</output>
    </Form>
  );
}

export function CheckboxPage() {
  return (
    <ComponentDefaultsProvider
      components={{
        Button: { defaultProps: { textColor: "default" } },
        IconButton: { defaultProps: { textColor: "default" } },
      }}
    >
      <CheckboxPageContent />
    </ComponentDefaultsProvider>
  );
}

function CheckboxPageContent() {
  return (
    <Stack gap={8}>
      <CheckboxPlayground />
      <Examples
        title="Default"
        hook="default"
        items={[{ label: "Default", props: { label: "Accept terms" } }]}
      />
      <Examples
        title="Colors"
        hook="colors"
        description="Checked boxes show each semantic accent. Light mode uses a darker checked fill on success, warning and info for readable white glyphs; dark mode retains the base accent."
        items={gallery("color", COLORS)}
      />
      <Examples
        title="Check Color"
        hook="check-colors"
        description="Default is white in light mode and black in dark mode. Auto chooses the higher contrast from the checked background; light and dark force a glyph color and may not meet contrast on every accent. For custom theme colors, use auto and verify contrast."
        items={CHECK_COLORS.map((checkColor) => ({
          label: checkColor,
          props: { label: checkColor, defaultChecked: true, checkColor },
        }))}
      />
      <Examples title="Sizes" hook="sizes" items={gallery("size", SIZES)} />
      <Examples title="Radius" hook="radius" items={gallery("radius", RADII)} />
      <Examples
        title="States"
        hook="states"
        items={[
          { label: "Checked", props: { defaultChecked: true, label: "Checked" } },
          { label: "Mixed", props: { indeterminate: true, label: "Mixed" } },
          { label: "Disabled", props: { disabled: true, label: "Disabled" } },
          { label: "Read-only", props: { readOnly: true, label: "Read-only" } },
          { label: "Error", props: { error: true, label: "Error" } },
          { label: "RTL", props: { dir: "rtl", label: "RTL" } },
        ]}
      />
      <section data-kx-checkbox-controlled>
        <h2>Controlled</h2>
        <ControlledExample />
        <ExampleCode
          code={
            'const [checked, setChecked] = useState(false);\n<Checkbox label="Controlled" checked={checked} onCheckedChange={setChecked} />'
          }
        />
      </section>
      <section>
        <h2>Native form</h2>
        <NativeFormExample />
        <ExampleCode
          code={
            '<form>\n  <Checkbox label="Subscribe" name="subscribe" value="yes" defaultChecked />\n  <Checkbox label="Required agreement" name="agreement" required />\n  <Button type="reset">Reset form</Button>\n</form>'
          }
        />
      </section>
      <section data-kx-checkbox-form>
        <h2>Form.Item</h2>
        <FormExample />
        <ExampleCode
          code={
            'const [submitted, setSubmitted] = useState(false);\n<Form initialValues={{ agreement: false }} onFinish={values => setSubmitted(values.agreement)}>\n  <Form.Item name="agreement" valuePropName="checked">\n    <Checkbox label="Form agreement" />\n  </Form.Item>\n  <Button type="submit">Submit Form</Button>\n  <output>{String(submitted)}</output>\n</Form>'
          }
        />
      </section>
      <PropsTable
        title="Checkbox props"
        rows={PROPS}
        description="Additional native span attributes and keyboard/focus handlers are forwarded to the visible control. Supply an accessible name."
      />
    </Stack>
  );
}
