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
