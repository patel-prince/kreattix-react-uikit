import { createRef, useState } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./index";
import { ThemeProvider } from "../ThemeProvider";
import { Form } from "../Form";

describe("Input.OTP", () => {
  it("renders one named native input and six decorative cells by default", () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(<Input.OTP aria-label="Verification code" ref={ref} />);
    const input = screen.getByRole("textbox", { name: "Verification code" });
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute("inputmode", "numeric");
    expect(input).toHaveAttribute("autocomplete", "one-time-code");
    expect(input).toHaveAttribute("pattern", "[0-9]{6}");
    expect(container.querySelectorAll("[data-kx-otp-slot]")).toHaveLength(6);
    expect(container.querySelectorAll("input")).toHaveLength(1);
    expect(container.querySelectorAll('[data-kx-otp-slot][aria-hidden="true"]')).toHaveLength(6);
  });

  it("preserves leading zeros, filters characters and reports completed edits once", () => {
    const changed = vi.fn();
    const complete = vi.fn();
    render(<Input.OTP aria-label="Code" length={4} onChange={changed} onComplete={complete} />);
    const input = screen.getByRole("textbox", { name: "Code" }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "0x1" } });
    expect(input).toHaveValue("01");
    expect(changed).toHaveBeenLastCalledWith("01");
    expect(complete).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "012345" } });
    expect(input).toHaveValue("0123");
    expect(complete).toHaveBeenCalledExactlyOnceWith("0123");
    fireEvent.change(input, { target: { value: "0123x" } });
    expect(complete).toHaveBeenCalledTimes(1);
    expect(changed).toHaveBeenCalledTimes(2);
  });

  it("supports formatted full paste and partial paste using the native selection", () => {
    const complete = vi.fn();
    render(<Input.OTP aria-label="Code" defaultValue="12" onComplete={complete} />);
    const input = screen.getByRole("textbox", { name: "Code" }) as HTMLInputElement;
    input.setSelectionRange(1, 2);
    fireEvent.paste(input, { clipboardData: { getData: () => "34-" } });
    expect(input).toHaveValue("134");
    fireEvent.paste(input, { clipboardData: { getData: () => "00-12 34" } });
    expect(input).toHaveValue("001234");
    expect(complete).toHaveBeenCalledExactlyOnceWith("001234");
  });

  it("supports controlled values and leaves rejected changes with the owner", () => {
    const requested = vi.fn();
    function Controlled() {
      const [value, setValue] = useState("12");
      return (
        <Input.OTP
          aria-label="Code"
          value={value}
          onChange={(next) => {
            requested(next);
            if (next !== "123") setValue(next);
          }}
        />
      );
    }
    render(<Controlled />);
    const input = screen.getByRole("textbox", { name: "Code" });
    fireEvent.change(input, { target: { value: "123" } });
    expect(requested).toHaveBeenLastCalledWith("123");
    expect(input).toHaveValue("12");
    fireEvent.change(input, { target: { value: "124" } });
    expect(input).toHaveValue("124");
  });

  it("supports alphanumeric codes, masking and theme appearance defaults", () => {
    const { container } = render(
      <ThemeProvider components={{ Input: { defaultProps: { size: "lg", radius: "full" } } }}>
        <Input.OTP aria-label="Code" mode="alphanumeric" masked defaultValue="A0-bZ" length={4} />
      </ThemeProvider>,
    );
    const input = screen.getByLabelText("Code");
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveAttribute("inputmode", "text");
    expect(input).toHaveValue("A0bZ");
    const slots = container.querySelectorAll("[data-kx-otp-slot]");
    expect(slots[0]).toHaveClass(/size-lg/);
    expect(slots[0]).toHaveClass(/radius-full/);
    expect(Array.from(slots).map((slot) => slot.textContent)).toEqual(["•", "•", "•", "•"]);
  });

  it("submits one native string, validates complete length and resets uncontrolled value", async () => {
    render(
      <form data-testid="form">
        <Input.OTP name="code" aria-label="Code" required length={4} defaultValue="01" />
        <button type="reset">Reset</button>
      </form>,
    );
    const form = screen.getByTestId("form") as HTMLFormElement;
    const input = within(form).getByRole("textbox", { name: "Code" }) as HTMLInputElement;
    expect(input.checkValidity()).toBe(false);
    fireEvent.change(input, { target: { value: "0123" } });
    expect(input.checkValidity()).toBe(true);
    expect(Array.from(new FormData(form).entries())).toEqual([["code", "0123"]]);
    form.reset();
    await waitFor(() => expect(input).toHaveValue("01"));
    expect(input.checkValidity()).toBe(false);
  });

  it("supports disabled/read-only semantics and never edits from paste", () => {
    const change = vi.fn();
    render(
      <>
        <Input.OTP aria-label="Disabled" disabled defaultValue="123" onChange={change} />
        <Input.OTP aria-label="Read only" readOnly defaultValue="456" onChange={change} />
      </>,
    );
    const disabled = screen.getByRole("textbox", { name: "Disabled" });
    const readOnly = screen.getByRole("textbox", { name: "Read only" });
    expect(disabled).toBeDisabled();
    expect(readOnly).toHaveAttribute("readonly");
    for (const input of [disabled, readOnly])
      fireEvent.paste(input, { clipboardData: { getData: () => "111111" } });
    expect(disabled).toHaveValue("123");
    expect(readOnly).toHaveValue("456");
    expect(change).not.toHaveBeenCalled();
  });

  it("retains code order in RTL and generates SSR markup without duplicated input names", () => {
    const markup = renderToString(
      <div dir="rtl">
        <Input.OTP name="otp" aria-label="Verification" defaultValue="012" length={4} />
      </div>,
    );
    expect(markup.match(/<input /g)).toHaveLength(1);
    expect(markup).toContain('dir="ltr"');
    expect(markup).toContain('value="012"');
    expect(markup.match(/data-kx-otp-slot=/g)).toHaveLength(4);
  });

  it("integrates directly with Kreattix Form.Item without requiring an extra callback", async () => {
    const finish = vi.fn();
    render(
      <Form initialValues={{ otp: "0012" }} onFinish={finish}>
        <Form.Item name="otp">
          <Input.OTP aria-label="Form code" length={4} />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );
    const input = screen.getByRole("textbox", { name: "Form code" });
    expect(input).toHaveValue("0012");
    fireEvent.change(input, { target: { value: "0897" } });
    expect(input).toHaveValue("0897");
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(finish).toHaveBeenCalledWith({ otp: "0897" }));
  });
});
