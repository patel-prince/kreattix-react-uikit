import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderToString } from "react-dom/server";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { Form } from "../Form";
import { Input } from "../Input";
import { Select } from "../Select";
import { Switch } from "../Switch";
import { Textarea } from "../Textarea";
import { createFormStore } from "../Form/useForm";
import { Field } from "./Field";

describe("Field", () => {
  it("defaults supported Field controls to full width without changing standalone controls", () => {
    render(
      <>
        <Field label="Automatic">
          <Input />
        </Field>
        <Field label="Intrinsic">
          <Input fullWidth={false} />
        </Field>
        <Field label="Select">
          <Select options={[{ value: "a", label: "A" }]} />
        </Field>
        <Field label="Note">
          <Textarea />
        </Field>
        <Field label="Explicit composition">
          <Field.Label />
          <Field.Control>
            <Input />
          </Field.Control>
        </Field>
        <Input aria-label="Standalone" />
      </>,
    );
    expect(screen.getByRole("textbox", { name: "Automatic" }).parentElement?.className).toContain(
      "fullWidth",
    );
    expect(
      screen.getByRole("textbox", { name: "Intrinsic" }).parentElement?.className,
    ).not.toContain("fullWidth");
    expect(
      screen.getByRole("textbox", { name: "Standalone" }).parentElement?.className,
    ).not.toContain("fullWidth");
    expect(
      screen.getByRole("textbox", { name: "Explicit composition" }).parentElement?.className,
    ).toContain("fullWidth");
    expect(screen.getByRole("combobox", { name: "Select" }).className).toContain("fullWidth");
    expect(screen.getByRole("textbox", { name: "Note" }).className).toContain("fullWidth");
  });
  it("associates accessible labels, persistent descriptions and required errors", async () => {
    const finish = vi.fn();
    render(
      <Form onFinish={finish}>
        <Field name="email" label="Email" required description="Account updates only.">
          <Input type="email" />
        </Field>
        <Button type="submit">Submit</Button>
      </Form>,
    );
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription("Account updates only.");
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    const error = await screen.findByRole("alert");
    expect(error).toHaveTextContent("Email is required");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Account updates only. Email is required");
    expect(finish).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Email is not a valid email");
    fireEvent.change(input, { target: { value: "a@b.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(finish).toHaveBeenCalledWith({ email: "a@b.com" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(input).toHaveAccessibleDescription("Account updates only.");
  });
  it("binds Checkbox and Switch automatically and keeps Form.Item and Form.Field compatibility", async () => {
    const finish = vi.fn();
    render(
      <Form onFinish={finish}>
        <Field name="accept">
          <Checkbox label="Accept" />
        </Field>
        <Form.Field name="enabled">
          <Switch label="Enabled" />
        </Form.Field>
        <Form.Item name="name" label="Name">
          <Input />
        </Form.Item>
        <Button type="submit">Save</Button>
      </Form>,
    );
    fireEvent.click(screen.getByRole("checkbox", { name: "Accept" }));
    fireEvent.click(screen.getByRole("switch", { name: "Enabled" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Name" }), {
      target: { value: "Prince" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() =>
      expect(finish).toHaveBeenCalledWith({ accept: true, enabled: true, name: "Prince" }),
    );
  });
  it("reuses one custom renderer at explicit error placement", async () => {
    render(
      <Form>
        <Field
          name="name"
          label="Name"
          description="Note"
          required
          renderError={(errors) => <strong>{errors.join("; ")}</strong>}
        >
          <Field.Label />
          <Field.Description />
          <Field.Error />
          <Field.Control>
            <Input />
          </Field.Control>
        </Field>
        <Button type="submit">Submit</Button>
      </Form>,
    );
    const input = screen.getByRole("textbox", { name: "Name" });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    const error = await screen.findByRole("alert");
    expect(within(error).getByText("Name is required").tagName).toBe("STRONG");
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(error.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(input).toHaveAccessibleDescription("Note Name is required");
  });
  it("works standalone with external errors and label tooltip", () => {
    render(
      <Field
        label="Email"
        description="Work email"
        errors="Already used"
        labelTooltip={{ content: "Account info", iconPosition: "end" }}
      >
        <Input type="email" />
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "Email" })).toHaveAccessibleDescription(
      "Work email Already used",
    );
    const button = screen.getByRole("button", { name: "Email information" });
    expect(button).toHaveAttribute("type", "button");
    fireEvent.click(button);
    expect(screen.getByText("Account info")).toBeInTheDocument();
  });
  it("does not add custom props to native controls and merges describedby", () => {
    render(
      <Field label="Native" description="Note" required>
        <input aria-describedby="external" />
      </Field>,
    );
    const control = screen.getByRole("textbox", { name: "Native" });
    expect(control).toHaveAttribute("required");
    expect(control).not.toHaveAttribute("size");
    expect(control).not.toHaveAttribute("error");
    expect(control.getAttribute("aria-describedby")).toContain("external");
  });
  it("binds typed number and multiple select inputs", async () => {
    const submit = vi.fn();
    render(
      <Form initialValues={{ count: 2, roles: ["admin"] }} onFinish={submit}>
        <Field name="count" label="Count">
          <Input.Number />
        </Field>
        <Field name="roles" label="Roles">
          <Select multiple options={[{ value: "admin", label: "Admin" }]} />
        </Field>
        <Button type="submit">Save</Button>
      </Form>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(submit).toHaveBeenCalledWith({ count: 2, roles: ["admin"] }));
  });
  it("renders accessible label and description in SSR", () => {
    const html = renderToString(
      <Field label="Name" description="Note">
        <Input />
      </Field>,
    );
    expect(html).toContain("aria-describedby");
    expect(html).toContain("htmlFor".toLowerCase().replace("html", ""));
    expect(html).toContain("Note");
  });
});

describe("Form store regression safeguards", () => {
  it("rejects unsafe prototype paths and validates numbers and arrays", async () => {
    const form = createFormStore();
    expect(() => form.setFieldValue("__proto__.bad", true)).toThrow(TypeError);
    expect(Object.prototype).not.toHaveProperty("bad");
    form._registerField("count", [{ type: "integer", min: 2, max: 8 }]);
    form.setFieldValue("count", 1);
    await expect(form.validateFields()).rejects.toMatchObject({ errorFields: [{ name: "count" }] });
    form.setFieldValue("count", 5);
    form._registerField("tags", [{ min: 2 }]);
    form.setFieldValue("tags", ["a"]);
    await expect(form.validateFields()).rejects.toMatchObject({ errorFields: [{ name: "tags" }] });
    form.setFieldValue("tags", ["a", "b"]);
    await expect(form.validateFields()).resolves.toMatchObject({ count: 5, tags: ["a", "b"] });
  });
  it("does not restore stale asynchronous errors after reset", async () => {
    const form = createFormStore();
    let resolve!: (value: string) => void;
    form._registerField("name", [
      {
        validator: () =>
          new Promise<string>((r) => {
            resolve = r;
          }),
      },
    ]);
    form.setFieldValue("name", "old");
    const pending = form.validateFields();
    form.resetFields();
    resolve("Old server error");
    await pending;
    expect(form.getFieldError("name")).toEqual([]);
  });
});
