import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { Input } from "../Input";
import { Select } from "../Select";
import { createFormStore } from "./useForm";
import { Form } from "./Form";

describe("Form", () => {
  it("submits values and validates required rules", async () => {
    const onFinish = vi.fn();
    const onFinishFailed = vi.fn();

    render(
      <Form onFinish={onFinish} onFinishFailed={onFinishFailed}>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: "Email required" }]}
        >
          <Input placeholder="Email" />
        </Form.Item>
        <Button type="submit">Submit</Button>
      </Form>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => {
      expect(screen.getByText("Email required")).toBeInTheDocument();
    });
    expect(onFinishFailed).toHaveBeenCalledTimes(1);
    expect(onFinish).not.toHaveBeenCalled();

    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "a@b.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => {
      expect(onFinish).toHaveBeenCalledWith({ email: "a@b.com" });
    });
  });

  it("supports Form.List add and remove", () => {
    render(
      <Form initialValues={{ tags: ["ui"] }}>
        <Form.List name="tags">
          {(fields, { add, remove }) => (
            <div>
              {fields.map((field, index) => (
                <div key={field.key}>
                  <Form.Item name={field.name}>
                    <Input placeholder={`Tag ${index}`} />
                  </Form.Item>
                  <Button type="button" onClick={() => remove(index)}>
                    Remove {index}
                  </Button>
                </div>
              ))}
              <Button type="button" onClick={() => add("new")}>
                Add
              </Button>
            </div>
          )}
        </Form.List>
      </Form>,
    );

    expect(screen.getByPlaceholderText("Tag 0")).toHaveValue("ui");
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByPlaceholderText("Tag 1")).toHaveValue("new");
    fireEvent.click(screen.getByRole("button", { name: "Remove 0" }));
    expect(screen.getByPlaceholderText("Tag 0")).toHaveValue("new");
  });

  it("injects only supported control callbacks", async () => {
    const onFinish = vi.fn();
    render(
      <Form onFinish={onFinish}>
        <Form.Item name="accepted" valuePropName="checked">
          <Checkbox label="Accepted" />
        </Form.Item>
        <Form.Item name="role">
          <Select
            aria-label="Role"
            options={[
              { value: "admin", label: "Admin" },
              { value: "member", label: "Member" },
            ]}
          />
        </Form.Item>
        <Button type="submit">Submit</Button>
      </Form>,
    );

    fireEvent.click(screen.getByRole("checkbox", { name: "Accepted" }));
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => {
      expect(onFinish).toHaveBeenCalledWith({ accepted: true });
    });
  });

  it("validates global regex patterns repeatedly", async () => {
    const form = createFormStore();
    form._registerField("code", [{ pattern: /^[A-Z]+$/g }]);
    form.setFieldValue("code", "ABC");

    await expect(form.validateFields(["code"])).resolves.toEqual({ code: "ABC" });
    await expect(form.validateFields(["code"])).resolves.toEqual({ code: "ABC" });
  });
});

describe("Form.List bounds", () => {
  it("resets list-level initialValue and respects the Form initialValues baseline", () => {
    const form = createFormStore();
    render(
      <Form form={form} initialValues={{ preferred: ["form"] }}>
        <Form.List name="rows" initialValue={["initial"]}>
          {(fields, { add }) => (
            <>
              {fields.map((field, index) => (
                <FieldRow key={field.key} field={field} index={index} />
              ))}
              <Button type="button" onClick={() => add("added")}>
                Add
              </Button>
            </>
          )}
        </Form.List>
        <Form.List name="preferred" initialValue={["list"]}>
          {() => null}
        </Form.List>
        <Button type="reset">Reset</Button>
      </Form>,
    );
    expect(form.getFieldValue("preferred")).toEqual(["form"]);
    expect(form.getFieldValue("rows")).toEqual(["initial"]);
    expect(form.isFieldsTouched()).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(form.getFieldValue("rows")).toEqual(["initial", "added"]);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(form.getFieldValue("rows")).toEqual(["initial"]);
    expect(form.getFieldValue("preferred")).toEqual(["form"]);
    expect(form.isFieldsTouched()).toBe(false);
  });
  it("enforces min and max, exposes flags, and guards repeated imperative operations", async () => {
    const onFinish = vi.fn();
    render(
      <Form initialValues={{ rows: ["a", "b"] }} onFinish={onFinish}>
        <Form.List name="rows" minItems={2} maxItems={3}>
          {(fields, operations) => (
            <>
              {fields.map((field, index) => (
                <FieldRow key={field.key} field={field} index={index} />
              ))}
              <output>
                {String(operations.canAdd)}:{String(operations.canRemove)}
              </output>
              <Button
                type="button"
                onClick={() => {
                  operations.add("c");
                  operations.add("d");
                }}
              >
                Add twice
              </Button>
              <Button
                type="button"
                onClick={() => {
                  operations.remove(0);
                  operations.remove(0);
                }}
              >
                Remove twice
              </Button>
            </>
          )}
        </Form.List>
        <Button type="submit">Save</Button>
      </Form>,
    );
    expect(screen.getByText("true:false")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove twice" }));
    expect(screen.getAllByRole("textbox")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Add twice" }));
    expect(screen.getByText("false:true")).toBeInTheDocument();
    expect(screen.getAllByRole("textbox")).toHaveLength(3);
    fireEvent.click(screen.getByRole("button", { name: "Remove twice" }));
    expect(screen.getByText("true:false")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(onFinish).toHaveBeenCalledWith({ rows: ["b", "c"] }));
  });
  it("rejects submission with external values below minimum and exposes list errors", async () => {
    const onFinish = vi.fn();
    render(
      <Form initialValues={{ rows: [] }} onFinish={onFinish}>
        <Form.List name="rows" minItems={1}>
          {(_, { errors, canAdd, canRemove }) => (
            <>
              <span>
                {String(canAdd)}:{String(canRemove)}
              </span>
              {errors.map((error) => (
                <span key={error}>{error}</span>
              ))}
            </>
          )}
        </Form.List>
        <Button type="submit">Save</Button>
      </Form>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Add at least 1 item.")).toBeInTheDocument();
    expect(onFinish).not.toHaveBeenCalled();
  });
});
function FieldRow({ field, index }: { field: { name: string }; index: number }) {
  return (
    <Form.Item name={field.name}>
      <Input aria-label={"Row " + index} />
    </Form.Item>
  );
}
