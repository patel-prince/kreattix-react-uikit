import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRef } from "react";
import { Form } from "../Form";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./Checkbox";
import { ThemeProvider } from "../ThemeProvider";

describe("Checkbox", () => {
  it("renders checkbox with label and handles toggle", () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox label="Accept terms" onCheckedChange={onCheckedChange} />);
    const cb = screen.getByRole("checkbox");
    expect(cb).not.toBeChecked();
    fireEvent.click(cb);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("supports indeterminate, error, size, and color", () => {
    render(<Checkbox label="Select all" indeterminate error size="lg" color="success" />);
    const cb = screen.getByRole("checkbox");
    expect(cb).toHaveAttribute("aria-invalid", "true");
    expect(cb).toHaveAttribute("data-indeterminate");
  });

  it("respects ThemeProvider Checkbox defaultProps", () => {
    render(
      <ThemeProvider components={{ Checkbox: { defaultProps: { size: "sm", color: "danger" } } }}>
        <Checkbox label="Themed" />
      </ThemeProvider>,
    );
    const label = screen.getByText("Themed").closest("label");
    expect(label?.className).toContain("size-sm");
    expect(label?.className).toContain("color-danger");
  });

  it("provides native form submission, required, refs, and native reset", async () => {
    const ref = createRef<HTMLElement>();
    const inputRef = createRef<HTMLInputElement>();
    const change = vi.fn();
    render(
      <form aria-label="example">
        <Checkbox
          label="Subscribe"
          name="subscribe"
          value="yes"
          required
          defaultChecked
          ref={ref}
          inputRef={inputRef}
          onCheckedChange={change}
        />
        <button type="reset">Reset</button>
      </form>,
    );
    const form = screen.getByRole("form") as HTMLFormElement;
    const checkbox = screen.getByRole("checkbox", { name: "Subscribe" });
    expect(ref.current).toBe(checkbox);
    expect(inputRef.current?.required).toBe(true);
    expect(new FormData(form).get("subscribe")).toBe("yes");
    fireEvent.click(checkbox);
    expect(new FormData(form).has("subscribe")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(checkbox).toBeChecked());
    expect(new FormData(form).get("subscribe")).toBe("yes");
    expect(change).toHaveBeenCalledTimes(1);
  });

  it("keeps controlled state authoritative and emits only one change", () => {
    const change = vi.fn();
    render(<Checkbox label="Controlled" checked={false} onCheckedChange={change} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(change).toHaveBeenCalledExactlyOnceWith(true);
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("does not change readonly or disabled controls and forwards aria", () => {
    const change = vi.fn();
    render(
      <>
        <Checkbox label="Readonly" readOnly onCheckedChange={change} aria-describedby="hint" />
        <Checkbox label="Disabled" disabled onCheckedChange={change} />
        <span id="hint">Hint</span>
      </>,
    );
    const readonly = screen.getByRole("checkbox", { name: "Readonly" });
    fireEvent.click(readonly);
    fireEvent.click(screen.getByRole("checkbox", { name: "Disabled" }));
    expect(change).not.toHaveBeenCalled();
    expect(readonly).toHaveAttribute("aria-readonly", "true");
    expect(readonly).toHaveAttribute("aria-describedby", "hint");
  });

  it("supports Form.Item checked binding", async () => {
    const finish = vi.fn();
    render(
      <Form initialValues={{ agree: false }} onFinish={finish}>
        <Form.Item name="agree" valuePropName="checked">
          <Checkbox label="Agree" />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(finish).toHaveBeenCalledWith({ agree: true }));
  });

  it("supports all checkColor modes, theme defaults and mixed glyph without leaking props", () => {
    const { rerender } = render(
      <ThemeProvider components={{ Checkbox: { defaultProps: { checkColor: "light" } } }}>
        <Checkbox label="Themed" defaultChecked />
      </ThemeProvider>,
    );
    expect(screen.getByRole("checkbox").className).toContain("check-light");
    rerender(<Checkbox label="Themed" checkColor="auto" indeterminate />);
    const control = screen.getByRole("checkbox");
    expect(control.className).toContain("check-auto");
    expect(control).toHaveAttribute("aria-checked", "mixed");
    expect(control).not.toHaveAttribute("checkColor");
    rerender(<Checkbox label="Themed" checkColor="dark" checked />);
    expect(screen.getByRole("checkbox").className).toContain("check-dark");
  });
});
