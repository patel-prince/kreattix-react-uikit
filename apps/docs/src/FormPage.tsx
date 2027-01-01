import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Col,
  ComponentDefaultsProvider,
  Field,
  Form,
  Input,
  Row,
  Select,
  Stack,
  Switch,
  Textarea,
  type FormProps,
} from "@kreattix/react-ui";
import { DemoCard } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

export const FORM_ACTION_DEFAULTS = {
  Button: { defaultProps: { textColor: "default" } },
  IconButton: { defaultProps: { textColor: "default" } },
} as const;
const OPTIONS = [
  { value: "admin", label: "Admin" },
  { value: "user", label: "User" },
] as const;
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Layout",
    fields: [
      { key: "layout", options: ["vertical", "horizontal", "inline"] },
      { key: "size", options: ["sm", "md", "lg"] },
      { key: "dir", options: ["ltr", "rtl"] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Behavior",
    fields: [
      { key: "validationMode", options: ["onSubmit", "onBlur", "onChange"] },
      { key: "disabled", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
];
const DEFAULTS: PlaygroundState = {};
const FORM_PROPS: readonly PropRow[] = [
  ["form", "FormInstance<T>", "Internal instance", "Optional controlled store from Form.useForm."],
  ["initialValues", "Partial<T>", "{}", "Initial values and reset baseline."],
  [
    "layout",
    "'vertical' | 'horizontal' | 'inline'",
    "'vertical'",
    "Field label layout; horizontal becomes stacked on narrow screens.",
  ],
  ["size", "'sm' | 'md' | 'lg'", "'md'", "Inherited control and label size."],
  ["disabled", "boolean", "false", "Disables form controls and managed submission."],
  [
    "validationMode",
    "'onSubmit' | 'onBlur' | 'onChange'",
    "'onSubmit'",
    "Select when registered fields validate. Field can override.",
  ],
  ["onFinish", "(values: T) => void", "Unset", "Runs after all registered rules pass."],
  [
    "onFinishFailed",
    "(info: FormFinishFailedInfo<T>) => void",
    "Unset",
    "Receives values and failed fields.",
  ],
  ["onValuesChange", "(changed, all) => void", "Unset", "Notifies on value edits."],
  [
    "noValidate",
    "boolean",
    "true",
    "Managed field validation shows inline errors. Set false to also enable native constraint validation.",
  ],
  [
    "onReset",
    "React.FormEventHandler",
    "Unset",
    "Native reset event; managed values reset unless prevented.",
  ],
  [
    "...formProps",
    "Native form attributes",
    "—",
    "id, className, aria-label, dir and native callbacks.",
  ],
];
const LIST_PROPS: readonly PropRow[] = [
  [
    "minItems",
    "number",
    "0",
    "Removal is blocked at or below the minimum; canRemove becomes false.",
  ],
  [
    "maxItems",
    "number",
    "Unlimited",
    "Adding is blocked at or above the maximum; canAdd becomes false.",
  ],
  ["name", "string", "Required", "Path to the list in the form values."],
  ["initialValue", "unknown[]", "Unset", "List default when not supplied in Form.initialValues."],
  [
    "children",
    "(fields, { add, remove, move }) => ReactNode",
    "Required",
    "Layout-independent rows with stable keys, names, canAdd, canRemove and list errors.",
  ],
];
function FormPlayground() {
  const [form] = Form.useForm();
  const [submitted, setSubmitted] = useState("");
  const watched = Form.useWatch<string>("email", form);
  return (
    <LayoutPlayground
      name="Form"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={["Form"]}
      description="Default-first form with automatic field binding, inline validation and reset."
      onReset={() => {
        form.resetFields();
        setSubmitted("");
      }}
      formatCode={(attrs) =>
        [
          'import { Form, Field, Input, Select, Switch, Checkbox, Button } from "@kreattix/react-ui";',
          "const [form] = Form.useForm();",
          "<Form form={form}" +
            (attrs ? " " + attrs : "") +
            " onFinish={(values) => console.log(values)}>",
          '  <Field name="email" label="Email" required><Input type="email" /></Field>',
          '  <Field name="role" label="Role" required><Select options={[{ value: "admin", label: "Admin" }, { value: "user", label: "User" }]} /></Field>',
          '  <Field name="notifications"><Switch label="Email notifications" /></Field>',
          '  <Field name="agree"><Checkbox label="I agree to terms" /></Field>',
          '  <Button type="submit">Submit</Button>',
          '  <Button type="reset" variant="outline" color="neutral">Reset</Button>',
          "</Form>",
        ].join("\n")
      }
      renderPreview={(root) => (
        <Form
          {...(root as Omit<FormProps, "form">)}
          form={form}
          onFinish={(values) => setSubmitted(JSON.stringify(values, null, 2))}
          onReset={() => setSubmitted("")}
        >
          <Field name="email" label="Email" required>
            <Input type="email" />
          </Field>
          <Field name="role" label="Role" required>
            <Select options={OPTIONS} />
          </Field>
          <Field name="notifications">
            <Switch label="Email notifications" />
          </Field>
          <Field name="agree">
            <Checkbox label="I agree to terms" />
          </Field>
          <Box>
            <Button type="submit">Submit</Button>{" "}
            <Button type="reset" variant="outline" color="neutral">
              Reset
            </Button>
          </Box>
          {watched && (
            <Box as="p" color="muted" m={0}>
              Watched email: {watched}
            </Box>
          )}
          {submitted && (
            <pre aria-live="polite" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
              {submitted}
            </pre>
          )}
        </Form>
      )}
    />
  );
}
const CONTACTS = { contacts: [{ name: "", email: "" }] };
function ContactList({ table = false }: { table?: boolean }) {
  const [result, setResult] = useState("");
  return (
    <Form
      data-demo={table ? "form-list-table" : "form-list-row"}
      initialValues={CONTACTS}
      onFinish={(values) => setResult(JSON.stringify(values, null, 2))}
    >
      <Form.List name="contacts" minItems={1} maxItems={4}>
        {(fields, { add, remove, move, canAdd, canRemove }) => (
          <Stack gap={3}>
            {table ? (
              <Box overflowX="auto" role="region" aria-label="Editable contacts table" tabIndex={0}>
                <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 460 }}>
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Email</th>
                      {canRemove && <th scope="col">Actions</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {fields.map((field, index) => (
                      <tr key={field.key}>
                        <td style={{ padding: 4 }}>
                          <Field name={field.name + ".name"} required>
                            <Input aria-label={"Contact " + (index + 1) + " name"} />
                          </Field>
                        </td>
                        <td style={{ padding: 4 }}>
                          <Field name={field.name + ".email"} required>
                            <Input
                              type="email"

                              aria-label={"Contact " + (index + 1) + " email"}
                            />
                          </Field>
                        </td>
                        {canRemove && (
                          <td style={{ padding: 4, verticalAlign: "top" }}>
                            <Button
                              type="button"
                              color="neutral"
                              variant="outline"
                              onClick={() => remove(index)}
                            >
                              Remove {index + 1}
                            </Button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Box>
            ) : (
              fields.map((field, index) => (
                <Row key={field.key} gutter={2}>
                  <Col span={{ xs: 12, md: 4 }}>
                    <Field name={field.name + ".name"} label="Name" required>
                      <Input />
                    </Field>
                  </Col>
                  <Col span={{ xs: 12, md: 5 }}>
                    <Field name={field.name + ".email"} label="Email" required>
                      <Input type="email" />
                    </Field>
                  </Col>
                  <Col span={{ xs: 12, md: 3 }}>
                    <Field.Actions>
                      <Stack gap={1}>
                        {canRemove && (
                          <Button
                            type="button"
                            color="neutral"
                            variant="outline"
                            onClick={() => remove(index)}
                          >
                            Remove {index + 1}
                          </Button>
                        )}
                        <Button
                          type="button"
                          color="neutral"
                          variant="outline"
                          disabled={index === 0}
                          ripple={false}
                          onClick={() => move(index, index - 1)}
                        >
                          Move up {index + 1}
                        </Button>
                      </Stack>
                    </Field.Actions>
                  </Col>
                </Row>
              ))
            )}
            <Box>
              {canAdd && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => add({ name: "", email: "" })}
                >
                  Add contact
                </Button>
              )}
            </Box>
          </Stack>
        )}
      </Form.List>
      <Button type="submit">Save contacts</Button>
      {result && <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{result}</pre>}
    </Form>
  );
}
const ROW_CODE = `<Form initialValues={{ contacts: [{ name: "", email: "" }] }}>
  <Form.List name="contacts" minItems={1} maxItems={4}>
    {(fields, { add, remove, move, canAdd, canRemove }) => (
      <>
        {fields.map((field, index) => (
          <Row key={field.key} gutter={2}>
            <Col span={{ xs: 12, md: 4 }}>
              <Field name={field.name + ".name"} label="Name" required><Input /></Field>
            </Col>
            <Col span={{ xs: 12, md: 5 }}>
              <Field name={field.name + ".email"} label="Email" required><Input type="email" /></Field>
            </Col>
            <Col span={{ xs: 12, md: 3 }}>
              <Field.Actions><Stack gap={1}>{canRemove && <Button type="button" color="neutral" variant="outline" onClick={() => remove(index)}>Remove {index + 1}</Button>}
              <Button type="button" color="neutral" variant="outline" disabled={index === 0} ripple={false} onClick={() => move(index, index - 1)}>Move up {index + 1}</Button></Stack></Field.Actions>
            </Col>
          </Row>
        ))}
        {canAdd && <Button type="button" variant="outline" onClick={() => add({ name: "", email: "" })}>Add contact</Button>}
      </>
    )}
  </Form.List>
  <Button type="submit">Save contacts</Button>
</Form>`;
const TABLE_CODE = `<Form initialValues={{ contacts: [{ name: "", email: "" }] }}>
  <Form.List name="contacts" minItems={1} maxItems={4}>
    {(fields, { add, remove, canAdd, canRemove }) => (
      <>
        <table>
          <thead><tr><th scope="col">Name</th><th scope="col">Email</th>{canRemove && <th scope="col">Actions</th>}</tr></thead>
          <tbody>{fields.map((field, index) => (
            <tr key={field.key}>
              <td><Field name={field.name + ".name"} required><Input aria-label={"Contact " + (index + 1) + " name"} /></Field></td>
              <td><Field name={field.name + ".email"} required><Input type="email" aria-label={"Contact " + (index + 1) + " email"} /></Field></td>
              {canRemove && <td style={{ verticalAlign: "top" }}><Button type="button" color="neutral" variant="outline" onClick={() => remove(index)}>Remove {index + 1}</Button></td>}
            </tr>
          ))}</tbody>
        </table>
        {canAdd && <Button type="button" variant="outline" onClick={() => add({ name: "", email: "" })}>Add contact</Button>}
      </>
    )}
  </Form.List>
  <Button type="submit">Save contacts</Button>
</Form>`;
export function FormPage() {
  return (
    <ComponentDefaultsProvider components={FORM_ACTION_DEFAULTS}>
      <Stack gap={8}>
        <FormPlayground />
        <section>
          <h2>Control integration</h2>
          <DemoCard
            label="Native and compound controls"
            description="Values bind automatically; Form.Item and Form.Field reuse Field."
          >
            <Form>
              <Field name="password" label="Password" required rules={[{ min: 8 }]}>
                <Input.Password />
              </Field>
              <Field name="quantity" label="Quantity">
                <Input.Number />
              </Field>
              <Field name="code" label="Code">
                <Input.OTP length={4} />
              </Field>
              <Field name="note" label="Notes" description="Optional additional information.">
                <Textarea />
              </Field>
              <Button type="submit">Submit</Button>
            </Form>
          </DemoCard>
          <ExampleCode
            code={
              '<Form>\n  <Field name="password" label="Password" required rules={[{ min: 8 }]}><Input.Password /></Field>\n  <Field name="quantity" label="Quantity"><Input.Number /></Field>\n  <Field name="code" label="Code"><Input.OTP length={4} /></Field>\n  <Field name="note" label="Notes" description="Optional additional information."><Textarea /></Field>\n  <Button type="submit">Submit</Button>\n</Form>'
            }
          />
        </section>
        <section>
          <h2>Form.List · Dynamic rows</h2>
          <DemoCard
            label="Responsive Row and Col"
            description="Each row has a stable key; add, remove or move entries. Minimum 1 and maximum 4 contacts; actions hide at the limits."
          >
            <ContactList />
          </DemoCard>
          <ExampleCode code={ROW_CODE} />
          <DemoCard
            label="Table-shaped form"
            description="Native semantic rows and cells; Form.List does not control layout. Minimum 1, maximum 4."
          >
            <ContactList table />
          </DemoCard>
          <ExampleCode code={TABLE_CODE} />
        </section>
        <section>
          <h2>External form libraries</h2>
          <Box as="p" color="muted">
            Use standalone Field and explicit controlled inputs with React Hook Form or TanStack
            Form. Do not bind the same input to two stores.
          </Box>
          <ExampleCode
            code={
              '<Field label="Email" errors={errors.email?.message}>\n  <Input {...register("email", { required: true })} />\n</Field>'
            }
          />
        </section>
        <PropsTable
          title="Form Props"
          rows={FORM_PROPS}
          description="Form owns the value store, validation and submission."
        />
        <PropsTable
          title="Form.List Props"
          rows={LIST_PROPS}
          description="Repeatable fields with add, remove and move operations."
        />
        <section>
          <h2>Form methods</h2>
          <Box as="p" color="muted">
            Form.useForm, Form.useWatch, getFieldValue, getFieldsValue, setFieldValue,
            setFieldsValue, validateFields, resetFields, getFieldError, isFieldsTouched and submit.
          </Box>
          <ExampleCode
            code={
              'const [form] = Form.useForm();\nconst email = Form.useWatch<string>("email", form);\nform.setFieldValue("email", "name@example.com");\nawait form.validateFields();\nform.resetFields();'
            }
          />
        </section>
      </Stack>
    </ComponentDefaultsProvider>
  );
}
