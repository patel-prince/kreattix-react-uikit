import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { LuPlus, LuTrash2 } from "react-icons/lu";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Form,
  IconButton,
  Input,
  Select,
  Stack,
  Switch,
  type FormLayout,
  type FormSize,
} from "@kreattix/react-ui";

const LAYOUTS: FormLayout[] = ["vertical", "horizontal", "inline"];
const SIZES: FormSize[] = ["sm", "md", "lg"];

function ExampleCode({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Box mt={3} radius="md" border overflow="hidden">
      <Flex justify="between" align="center" p={3} bg="surface">
        <Button variant="ghost" color="neutral" size="sm" onClick={() => setOpen(!open)}>
          {open ? "Hide Code" : "Show Code"}
        </Button>
        <Button
          variant="outline"
          color="neutral"
          size="sm"
          onClick={() => navigator.clipboard.writeText(code)}
        >
          Copy
        </Button>
      </Flex>
      {open && (
        <Highlight theme={themes.vsDark} code={code} language="tsx">
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre style={{ ...style, margin: 0, padding: 16, fontSize: 13, overflowX: "auto" }}>
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      )}
    </Box>
  );
}

export function FormPage() {
  const [form] = Form.useForm();
  const watchedEmail = Form.useWatch<string>("email", form);
  const [layout, setLayout] = useState<FormLayout>("vertical");
  const [size, setSize] = useState<FormSize>("md");
  const [disabled, setDisabled] = useState(false);
  const [submitted, setSubmitted] = useState<string>("");
  const [showCode, setShowCode] = useState(false);

  const code = `import { Button, Checkbox, Form, Input, Select } from "@kreattix/react-ui";

const [form] = Form.useForm();

<Form form={form} layout="${layout}" size="${size}"${disabled ? " disabled" : ""} onFinish={(v) => console.log(v)}>
  <Form.Item name="email" label="Email" rules={[{ required: true }]}>
    <Input placeholder="you@example.com" fullWidth />
  </Form.Item>
  <Form.Item name="role" label="Role" rules={[{ required: true }]}>
    <Select options={[{ value: "admin", label: "Admin" }, { value: "user", label: "User" }]} fullWidth />
  </Form.Item>
  <Form.Item name="agree" valuePropName="checked">
    <Checkbox label="I agree to terms" />
  </Form.Item>
  <Button type="submit">Submit</Button>
</Form>`;

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            height: 460,
          }}
        >
          <Box p={6} bg="surface" overflow="auto" minW={0}>
            <Form
              form={form}
              layout={layout}
              size={size}
              disabled={disabled}
              initialValues={{ role: "user", notifications: true }}
              onFinish={(vals) => setSubmitted(JSON.stringify(vals, null, 2))}
            >
              <Form.Item
                name="email"
                label="Email"
                rules={[{ required: true, message: "Please enter your email" }]}
              >
                <Input placeholder="you@example.com" fullWidth />
              </Form.Item>

              <Form.Item
                name="role"
                label="Role"
                rules={[{ required: true, message: "Please select a role" }]}
              >
                <Select
                  options={[
                    { value: "admin", label: "Admin" },
                    { value: "user", label: "User" },
                  ]}
                  fullWidth
                />
              </Form.Item>

              <Form.Item name="notifications" valuePropName="checked">
                <Switch label="Email notifications" />
              </Form.Item>

              <Form.Item name="agree" valuePropName="checked">
                <Checkbox label="I agree to terms" />
              </Form.Item>

              <Flex gap={3}>
                <Button type="submit">Submit</Button>
                <Button
                  type="button"
                  variant="outline"
                  color="neutral"
                  onClick={() => form.resetFields()}
                >
                  Reset
                </Button>
              </Flex>

              {watchedEmail ? (
                <div style={{ fontSize: 12, color: "var(--kx-text-muted)" }}>
                  Watched email: <code>{watchedEmail}</code>
                </div>
              ) : null}

              {submitted ? (
                <Box
                  p={3}
                  bg="body"
                  border
                  radius="md"
                  style={{ fontFamily: "var(--kx-font-mono)", fontSize: 12 }}
                >
                  {submitted}
                </Box>
              ) : null}
            </Form>
          </Box>

          <Flex
            direction="column"
            gap={3}
            p={4}
            borderLeft
            overflowY="auto"
            style={{ fontSize: 13 }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Layout</span>
              <select
                value={layout}
                onChange={(e) => setLayout(e.target.value as FormLayout)}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                {LAYOUTS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as FormSize)}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
              />
              disabled
            </label>
          </Flex>
        </Box>

        <Box mt={3} radius="md" border overflow="hidden">
          <Flex justify="between" align="center" p={3} bg="surface">
            <Button
              variant="ghost"
              color="neutral"
              size="sm"
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button
              variant="outline"
              color="neutral"
              size="sm"
              onClick={() => navigator.clipboard.writeText(code)}
            >
              Copy
            </Button>
          </Flex>
          {showCode && (
            <Highlight theme={themes.vsDark} code={code} language="tsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre style={{ ...style, margin: 0, padding: 16, fontSize: 13, overflowX: "auto" }}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          )}
        </Box>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Form.List (Dynamic Array)
        </h2>
        <Box p={4} bg="surface" border radius="lg" maxW={500}>
          <Form initialValues={{ members: ["Alice", "Bob"] }}>
            <Form.List name="members">
              {(fields, { add, remove }) => (
                <Stack gap={3}>
                  {fields.map((field, index) => (
                    <Flex key={field.key} gap={2} align="center">
                      <Flex.Item grow>
                        <Form.Item name={field.name}>
                          <Input placeholder={`Member ${index + 1}`} fullWidth />
                        </Form.Item>
                      </Flex.Item>
                      <IconButton
                        type="button"
                        variant="ghost"
                        color="danger"
                        aria-label="Remove member"
                        icon={<LuTrash2 />}
                        onClick={() => remove(index)}
                      />
                    </Flex>
                  ))}
                  <Button type="button" variant="outline" icon={<LuPlus />} onClick={() => add("")}>
                    Add Member
                  </Button>
                </Stack>
              )}
            </Form.List>
          </Form>
        </Box>
        <ExampleCode
          code={`<Form initialValues={{ members: ["Alice"] }}>\n  <Form.List name="members">\n    {(fields, { add, remove }) => (\n      <Stack gap={3}>\n        {fields.map((field, i) => (\n          <Flex key={field.key} gap={2}>\n            <Form.Item name={field.name}><Input fullWidth /></Form.Item>\n            <IconButton type="button" onClick={() => remove(i)} icon={<LuTrash2 />} aria-label="Remove" />\n          </Flex>\n        ))}\n        <Button type="button" onClick={() => add("")}>Add Member</Button>\n      </Stack>\n    )}\n  </Form.List>\n</Form>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>With React Hook Form</h2>
        <Box p={4} bg="surface" border radius="lg">
          <p style={{ margin: 0, fontSize: 13, color: "var(--kx-text-muted)" }}>
            All form controls (<code>Input</code>, <code>Textarea</code>, <code>Select</code>,{" "}
            <code>Checkbox</code>, <code>Switch</code>) also work standalone with{" "}
            <code>react-hook-form</code> via <code>register</code> or <code>Controller</code>.
          </p>
          <ExampleCode
            code={`import { Controller, useForm } from "react-hook-form";
import { Button, Checkbox, Input, Select } from "@kreattix/react-ui";

function MyForm() {
  const { register, control, handleSubmit, formState: { errors } } = useForm();
  return (
    <form onSubmit={handleSubmit((data) => console.log(data))}>
      <Input {...register("email", { required: true })} error={!!errors.email} />
      <Controller
        name="role"
        control={control}
        render={({ field }) => (
          <Select options={[{ value: "admin", label: "Admin" }]} value={field.value} onValueChange={field.onChange} />
        )}
      />
      <Controller
        name="agree"
        control={control}
        render={({ field }) => (
          <Checkbox checked={field.value} onCheckedChange={field.onChange} label="I agree" />
        )}
      />
      <Button type="submit">Submit</Button>
    </form>
  );
}`}
          />
        </Box>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Form Props</h2>
        <Box mt={3} radius="md" border overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ backgroundColor: "var(--kx-surface)", textAlign: "left" }}>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Prop
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Type
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Default
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["form", "FormInstance<T>", "Internal"],
                ["initialValues", "Partial<T>", "—"],
                ["layout", "'vertical' | 'horizontal' | 'inline'", "'vertical'"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["disabled", "boolean", "false"],
                ["onFinish", "(values: T) => void", "—"],
                ["onFinishFailed", "(info) => void", "—"],
                ["onValuesChange", "(changed, all) => void", "—"],
              ].map(([prop, type, def]) => (
                <tr key={prop}>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                    }}
                  >
                    {prop}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                      color: "var(--kx-text-muted)",
                    }}
                  >
                    {type}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                    }}
                  >
                    {def}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </section>
    </Stack>
  );
}
