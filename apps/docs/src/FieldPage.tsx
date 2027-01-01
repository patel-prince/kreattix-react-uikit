import {
  Box,
  Button,
  ComponentDefaultsProvider,
  Field,
  Form,
  Input,
  Stack,
  type FieldProps,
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
import { FORM_ACTION_DEFAULTS } from "./FormPage";
const DEFAULTS: PlaygroundState = {};
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Content",
    fields: [
      { key: "label", text: true, placeholder: "Email" },
      { key: "description", text: true },
      { key: "labelTooltip", text: true },
      { key: "iconPosition", options: ["before", "after", "end"] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "State",
    fields: [
      { key: "size", options: ["sm", "md", "lg"] },
      { key: "required", options: [true, false] },
      { key: "disabled", options: [true, false] },
      { key: "errors", text: true },
      { key: "dir", options: ["ltr", "rtl"] },
    ].map((field) => ({ ...field, responsive: false })),
  },
];
const PROPS: readonly PropRow[] = [
  [
    "name",
    "string",
    "Unset",
    "Path to managed value within Form, or native field name standalone.",
  ],
  ["label", "ReactNode", "Unset", "Visible accessible label, linked to the control."],
  [
    "required",
    "boolean",
    "false",
    "Required indicator and managed required rule; native constraint standalone.",
  ],
  ["disabled", "boolean", "Inherited", "Disables control."],
  ["size", "'sm' | 'md' | 'lg'", "Inherited", "Control and label size."],
  ["description", "ReactNode", "Unset", "Persistent note below the control, before errors."],
  [
    "labelTooltip",
    "ReactNode | FieldTooltipOptions",
    "Unset",
    "Info tooltip; iconPosition before, after (default), or end.",
  ],
  ["rules", "FormRule[]", "[]", "Managed validation rules, including custom async validators."],
  [
    "errors",
    "string | readonly string[]",
    "Unset",
    "External errors, e.g. server-side or external form state.",
  ],
  ["invalid", "boolean", "Derived", "Override the visual and accessibility invalid state."],
  [
    "renderError",
    "(errors) => ReactNode",
    "Unset",
    "One renderer for default and explicit Field.Error placement.",
  ],
  [
    "validationMode",
    "'onSubmit' | 'onBlur' | 'onChange'",
    "Inherited",
    "Override form-level validation trigger.",
  ],
  ["valuePropName", "string", "Auto", "Explicit binding value property for custom controls."],
  [
    "trigger",
    "'onChange' | 'onValueChange' | 'onCheckedChange'",
    "Auto",
    "Explicit custom event override.",
  ],
  [
    "composed",
    "boolean",
    "Auto-detected",
    "Use Field parts for custom placement, including nested wrappers.",
  ],
  [
    "help / extra",
    "ReactNode",
    "Unset",
    "Legacy Form.Item helper/extra content. Prefer description for new fields.",
  ],
];
function previewProps(state: PlaygroundState): FieldProps {
  const { iconPosition, labelTooltip, ...rest } = state;
  return {
    label: "Email",
    ...rest,
    labelTooltip:
      typeof labelTooltip === "string" && labelTooltip
        ? typeof iconPosition === "string"
          ? { content: labelTooltip, iconPosition: iconPosition as "before" | "after" | "end" }
          : labelTooltip
        : undefined,
  } as FieldProps;
}
export function FieldPage() {
  return (
    <ComponentDefaultsProvider components={FORM_ACTION_DEFAULTS}>
      <Stack gap={8}>
        <LayoutPlayground
          name="Field"
          groups={GROUPS}
          defaults={DEFAULTS}
          labels={["Field"]}
          description="Standalone accessible Field; add a name and wrap in Form for managed values."
          renderPreview={(root) => (
            <Field {...previewProps(root)}>
              <Input type="email" />
            </Field>
          )}
          formatCode={(_attrs, _item, root) => {
            const { iconPosition, labelTooltip, ...rest } = root;
            const attrs = jsxProps({ label: "Email", ...rest });
            const tooltip =
              typeof labelTooltip === "string" && labelTooltip
                ? typeof iconPosition === "string"
                  ? " labelTooltip={{ content: " +
                    JSON.stringify(labelTooltip) +
                    ", iconPosition: " +
                    JSON.stringify(iconPosition) +
                    " }}"
                  : " labelTooltip=" + JSON.stringify(labelTooltip)
                : "";
            return (
              'import { Field, Input } from "@kreattix/react-ui";\n\n<Field ' +
              attrs +
              tooltip +
              '>\n  <Input type="email" />\n</Field>'
            );
          }}
        />
        <section>
          <h2>Label information</h2>
          <Stack gap={3}>
            {(["before", "after", "end"] as const).map((iconPosition) => (
              <DemoCard key={iconPosition} label={iconPosition}>
                <Field
                  label="Email"
                  labelTooltip={{ content: "Used for account updates.", iconPosition }}
                >
                  <Input type="email" />
                </Field>
                <ExampleCode
                  code={
                    '<Field label="Email" labelTooltip={{ content: "Used for account updates.", iconPosition: "' +
                    iconPosition +
                    '" }}>\n  <Input type="email" />\n</Field>'
                  }
                />
              </DemoCard>
            ))}
          </Stack>
        </section>
        <section>
          <h2>Messages and custom placement</h2>
          <DemoCard label="Automatically displayed description and error">
            <Form>
              <Field name="email" label="Email" description="Work email only." required>
                <Input type="email" />
              </Field>
              <Button type="submit">Submit</Button>
            </Form>
            <ExampleCode
              code={
                '<Form>\n  <Field name="email" label="Email" description="Work email only." required><Input type="email" /></Field>\n  <Button type="submit">Submit</Button>\n</Form>'
              }
            />
          </DemoCard>
          <DemoCard label="One renderer, custom placement">
            <Form>
              <Field
                name="email"
                label="Email"
                required
                description="Work email only."
                renderError={(errors) => <strong>{errors.join(", ")}</strong>}
              >
                <Field.Label />
                <Field.Description />
                <Field.Control>
                  <Input type="email" />
                </Field.Control>
                <Field.Error />
              </Field>
              <Button type="submit">Submit</Button>
            </Form>
            <ExampleCode
              code={
                '<Form>\n  <Field name="email" label="Email" required description="Work email only." renderError={errors => <strong>{errors.join(", ")}</strong>}>\n    <Field.Label />\n    <Field.Description />\n    <Field.Control><Input type="email" /></Field.Control>\n    <Field.Error />\n  </Field>\n  <Button type="submit">Submit</Button>\n</Form>'
              }
            />
          </DemoCard>
          <DemoCard label="External validation state">
            <Field
              label="Email"
              errors="Email is already in use."
              description="Choose another email."
            >
              <Input type="email" defaultValue="name@example.com" />
            </Field>
            <ExampleCode
              code={
                '<Field label="Email" errors="Email is already in use." description="Choose another email.">\n  <Input type="email" defaultValue="name@example.com" />\n</Field>'
              }
            />
          </DemoCard>
        </section>
        <PropsTable
          title="Field Props"
          rows={PROPS}
          description="One wrapper by default; Input, Input.Password, Input.Number, Select and Textarea expand to the available width unless fullWidth is explicitly false. Compound parts support custom placement."
        />
        <section>
          <h2>Compound parts</h2>
          <Box as="p" color="muted">
            Field.Label, Field.Control, Field.Description and Field.Error share the parent state.
            Field.Item reuses the Base UI group item primitive for individual checkbox/radio group
            entries. Form.List remains responsible for array data. Field.Actions reserves a standard
            label slot so actions align to neighbouring labelled inputs, including when errors or
            descriptions are displayed. Set reserveLabelSpace to false in tables or unlabelled rows.
          </Box>
        </section>
      </Stack>
    </ComponentDefaultsProvider>
  );
}
