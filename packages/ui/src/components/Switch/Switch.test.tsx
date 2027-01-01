import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Form, Switch, ThemeProvider } from "../../index";

describe("Switch", () => {
  it("renders a named native button, toggles once and never submits a form", () => {
    const onCheckedChange = vi.fn();
    const onSubmit = vi.fn((event) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Switch label="Notifications" onCheckedChange={onCheckedChange} />
      </form>,
    );
    const sw = screen.getByRole("switch", { name: "Notifications" });
    expect(sw).toBeInstanceOf(HTMLButtonElement);
    expect(sw).not.toBeChecked();
    fireEvent.click(sw);
    expect(sw).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText("Notifications"));
    expect(sw).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it("supports controlled state without changing it until the owner updates", () => {
    const onCheckedChange = vi.fn();
    const { rerender } = render(
      <Switch aria-label="Controlled" checked={false} onCheckedChange={onCheckedChange} />,
    );
    const sw = screen.getByRole("switch", { name: "Controlled" });
    fireEvent.click(sw);
    expect(sw).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    rerender(<Switch aria-label="Controlled" checked onCheckedChange={onCheckedChange} />);
    expect(sw).toBeChecked();
  });

  it("supports size, color, labelPosition, dir and named styling slots", () => {
    render(
      <Switch
        label="Dark Mode"
        size="lg"
        color="success"
        labelPosition="start"
        dir="rtl"
        classNames={{ root: "wrap", control: "control", thumb: "thumb", label: "label" }}
      />,
    );
    const label = screen.getByText("Dark Mode").closest("label")?.parentElement;
    expect(label).toHaveClass("wrap");
    expect(label?.className).toContain("size-lg");
    expect(label?.className).toContain("color-success");
    expect(label).toHaveAttribute("dir", "rtl");
    const sw = screen.getByRole("switch");
    expect(sw).toHaveClass("control");
    expect(sw.firstElementChild).toHaveClass("thumb");
    expect(screen.getByText("Dark Mode")).toHaveClass("label");
  });

  it("respects ThemeProvider defaults and explicit overrides", () => {
    render(
      <ThemeProvider
        components={{ Switch: { defaultProps: { size: "sm", color: "warning", disabled: true } } }}
      >
        <Switch label="Themed" />
        <Switch label="Override" disabled={false} color="success" />
      </ThemeProvider>,
    );
    const label = screen.getByText("Themed").closest("label")?.parentElement;
    expect(label?.className).toContain("size-sm");
    expect(label?.className).toContain("color-warning");
    expect(screen.getByRole("switch", { name: "Themed" })).toBeDisabled();
    expect(screen.getByRole("switch", { name: "Override" })).not.toBeDisabled();
  });

  it("associates an external label, forwards the root ref/id and preserves ARIA attributes", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <>
        <span id="external-label">Privacy</span>
        <p id="help">Manage visibility</p>
        <Switch
          id="privacy"
          ref={ref}
          aria-labelledby="external-label"
          aria-describedby="help"
          error
        />
      </>,
    );
    const sw = screen.getByRole("switch", { name: "Privacy" });
    expect(ref.current).toBe(sw);
    expect(sw).toHaveAttribute("id", "privacy");
    expect(sw).toHaveAccessibleDescription("Manage visibility");
    expect(sw).toHaveAttribute("aria-invalid", "true");
  });

  it("does not activate disabled or read-only switches; read-only remains focusable", () => {
    const onCheckedChange = vi.fn();
    render(
      <>
        <Switch label="Disabled" disabled onCheckedChange={onCheckedChange} />
        <Switch label="Read-only" readOnly defaultChecked onCheckedChange={onCheckedChange} />
      </>,
    );
    const disabled = screen.getByRole("switch", { name: "Disabled" });
    const readOnly = screen.getByRole("switch", { name: "Read-only" });
    expect(disabled).toBeDisabled();
    expect(readOnly).toHaveAttribute("aria-readonly", "true");
    expect(readOnly).not.toBeDisabled();
    fireEvent.click(disabled);
    fireEvent.click(readOnly);
    fireEvent.click(screen.getByText("Read-only"));
    expect(readOnly).toBeChecked();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("serializes native values, optionally serializes uncheckedValue and resets without callbacks", async () => {
    const onCheckedChange = vi.fn();
    render(
      <form data-testid="form">
        <Switch
          label="Notifications"
          name="notifications"
          value="yes"
          uncheckedValue="no"
          defaultChecked
          onCheckedChange={onCheckedChange}
        />
        <Switch label="Disabled" name="disabled" defaultChecked disabled />
        <Switch label="Read-only" name="readonly" readOnly defaultChecked />
        <Switch label="Unchecked" name="unchecked" />
        <button type="reset">Reset</button>
      </form>,
    );
    const form = screen.getByTestId("form") as HTMLFormElement;
    const sw = screen.getByRole("switch", { name: "Notifications" });
    expect(Object.fromEntries(new FormData(form))).toEqual({
      notifications: "yes",
      readonly: "on",
    });
    fireEvent.click(sw);
    expect(Object.fromEntries(new FormData(form))).toEqual({ notifications: "no", readonly: "on" });
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(sw).toBeChecked());
    expect(new FormData(form).get("notifications")).toBe("yes");
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("respects required validity and external form ownership", () => {
    render(
      <>
        <form id="external" data-testid="external" />
        <Switch label="Agreement" name="agree" form="external" required />
      </>,
    );
    const form = screen.getByTestId("external") as HTMLFormElement;
    const sw = screen.getByRole("switch", { name: "Agreement" });
    expect(sw).toHaveAttribute("aria-required", "true");
    expect(form.checkValidity()).toBe(false);
    fireEvent.click(sw);
    expect(form.checkValidity()).toBe(true);
    expect(new FormData(form).get("agree")).toBe("on");
  });

  it("does not reset a controlled value on native form reset", async () => {
    function Demo() {
      const [checked, setChecked] = useState(false);
      return (
        <form data-testid="form">
          <Switch label="Controlled" checked={checked} onCheckedChange={setChecked} name="value" />
          <button type="reset">Reset</button>
        </form>
      );
    }
    render(<Demo />);
    const sw = screen.getByRole("switch", { name: "Controlled" });
    fireEvent.click(sw);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(sw).toBeChecked());
    await waitFor(() =>
      expect(new FormData(screen.getByTestId("form") as HTMLFormElement).get("value")).toBe("on"),
    );
  });

  it("integrates with Form.Item's checked value and submits the boolean", async () => {
    const onFinish = vi.fn();
    render(
      <Form initialValues={{ notifications: false }} onFinish={onFinish}>
        <Form.Item name="notifications" valuePropName="checked">
          <Switch label="Notifications" />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );
    const sw = screen.getByRole("switch", { name: "Notifications" });
    expect(sw).not.toBeChecked();
    fireEvent.click(sw);
    expect(sw).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(onFinish).toHaveBeenCalledWith({ notifications: true }));
  });
  it("keeps the same native button, state and ref when the appearance variant changes", () => {
    const ref = createRef<HTMLButtonElement>();
    const onCheckedChange = vi.fn();
    const { rerender } = render(
      <Switch label="Variant" ref={ref} onCheckedChange={onCheckedChange} />,
    );
    const button = screen.getByRole("switch", { name: "Variant" });
    const originalClass = button.parentElement?.className;
    expect(originalClass).not.toContain("variant-thin");
    fireEvent.click(button);
    expect(button).toBeChecked();
    rerender(<Switch label="Variant" variant="thin" ref={ref} onCheckedChange={onCheckedChange} />);
    expect(screen.getByRole("switch", { name: "Variant" })).toBe(button);
    expect(ref.current).toBe(button);
    expect(button.parentElement?.className).toContain("variant-thin");
    expect(button).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    rerender(
      <Switch label="Variant" variant="default" ref={ref} onCheckedChange={onCheckedChange} />,
    );
    expect(button.parentElement?.className).toBe(originalClass);
    expect(button).toBeChecked();
  });

  it("supports thin variant theme defaults and explicit default overrides", () => {
    render(
      <ThemeProvider components={{ Switch: { defaultProps: { variant: "thin" } } }}>
        <Switch label="Themed thin" />
        <Switch variant="default" label="Explicit default" />
      </ThemeProvider>,
    );
    expect(screen.getByRole("switch", { name: "Themed thin" }).parentElement?.className).toContain(
      "variant-thin",
    );
    expect(
      screen.getByRole("switch", { name: "Explicit default" }).parentElement?.className,
    ).not.toContain("variant-thin");
  });
});
