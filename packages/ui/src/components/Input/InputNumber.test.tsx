import { createRef, useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./index";
import { Form } from "../Form";
import { ThemeProvider } from "../ThemeProvider";

describe("Input.Number", () => {
  it("renders a blank labelled native editing input and accessible step controls", () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(<Input.Number aria-label="Quantity" ref={ref} />);
    const input = screen.getByRole("textbox", { name: "Quantity" });
    expect(ref.current).toBe(input);
    expect(input).toHaveValue("");
    expect(input).toHaveAttribute("aria-roledescription", "Number field");
    expect(screen.getByRole("button", { name: "Increase value" })).toHaveAttribute(
      "tabindex",
      "-1",
    );
    expect(screen.getByRole("button", { name: "Decrease value" })).toHaveAttribute(
      "type",
      "button",
    );
    expect(container.querySelector('[aria-hidden="true"][type="number"]')).toBeInTheDocument();
  });

  it("uses primitive stepping, obeys bounds and emits numbers rather than strings", () => {
    const changed = vi.fn();
    const committed = vi.fn();
    render(
      <Input.Number
        aria-label="Quantity"
        defaultValue={2}
        min={0}
        max={4}
        step={2}
        onChange={changed}
        onCommit={committed}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Quantity" });
    const up = screen.getByRole("button", { name: "Increase value" });
    const down = screen.getByRole("button", { name: "Decrease value" });
    fireEvent.click(up);
    expect(input).toHaveValue("4");
    expect(changed).toHaveBeenLastCalledWith(4);
    expect(committed).toHaveBeenLastCalledWith(4);
    expect(up).toBeDisabled();
    fireEvent.click(down);
    expect(input).toHaveValue("2");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(input).toHaveValue("0");
    expect(down).toBeDisabled();
  });

  it("allows decimal typing, clears to null and commits on blur", () => {
    const changed = vi.fn();
    const committed = vi.fn();
    render(
      <Input.Number
        aria-label="Amount"
        locale="en-US"
        step="any"
        onChange={changed}
        onCommit={committed}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Amount" });
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "-2.75" } });
    expect(changed).toHaveBeenLastCalledWith(-2.75);
    fireEvent.blur(input);
    expect(committed).toHaveBeenLastCalledWith(-2.75);
    fireEvent.change(input, { target: { value: "" } });
    expect(changed).toHaveBeenLastCalledWith(null);
  });

  it("respects controlled numeric ownership, externally changed values and null", () => {
    function Controlled() {
      const [value, setValue] = useState<number | null>(5);
      return (
        <>
          <Input.Number aria-label="Number" value={value} onChange={setValue} />
          <button onClick={() => setValue(12)}>Set twelve</button>
          <button onClick={() => setValue(null)}>Clear</button>
        </>
      );
    }
    render(<Controlled />);
    const input = screen.getByRole("textbox", { name: "Number" });
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }));
    expect(input).toHaveValue("6");
    fireEvent.click(screen.getByRole("button", { name: "Set twelve" }));
    expect(input).toHaveValue("12");
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(input).toHaveValue("");
  });

  it("formats with locale, explicit precision, and currency; raw submitted value stays numeric", () => {
    render(
      <form data-testid="form">
        <Input.Number
          name="amount"
          aria-label="Amount"
          defaultValue={1234.5}
          locale="en-US"
          format={{ style: "currency", currency: "USD" }}
          precision={2}
        />
      </form>,
    );
    const input = screen.getByRole("textbox", { name: "Amount" });
    expect(input).toHaveValue("$1,234.50");
    const form = screen.getByTestId("form") as HTMLFormElement;
    expect(Array.from(new FormData(form).entries())).toEqual([["amount", "1234.5"]]);
  });

  it("preserves native reset and controlled Form.Item values", async () => {
    const changed = vi.fn();
    render(
      <form data-testid="native">
        <Input.Number name="amount" aria-label="Amount" defaultValue={2} onChange={changed} />
      </form>,
    );
    const form = screen.getByTestId("native") as HTMLFormElement;
    fireEvent.change(screen.getByRole("textbox", { name: "Amount" }), { target: { value: "8" } });
    expect(new FormData(form).get("amount")).toBe("8");
    form.reset();
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Amount" })).toHaveValue("2"));
    expect(new FormData(form).get("amount")).toBe("2");
    expect(changed).toHaveBeenCalledTimes(1);
  });

  it("directly integrates with Kreattix Form.Item numeric values", async () => {
    const finish = vi.fn();
    render(
      <Form onFinish={finish} initialValues={{ quantity: 5 }}>
        <Form.Item name="quantity">
          <Input.Number aria-label="Form quantity" />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );
    const input = screen.getByRole("textbox", { name: "Form quantity" });
    expect(input).toHaveValue("5");
    fireEvent.change(input, { target: { value: "12" } });
    expect(input).toHaveValue("12");
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(finish).toHaveBeenCalledWith({ quantity: 12 }));
  });

  it("renders read-only and disabled states and honors hidden controls, adornments and theme", () => {
    const { container } = render(
      <ThemeProvider components={{ Input: { defaultProps: { size: "lg", radius: "full" } } }}>
        <Input.Number aria-label="Disabled" disabled />
        <Input.Number aria-label="Read only" readOnly />
        <Input.Number aria-label="Without controls" controls={false} error prefix="$" suffix="kg" />
      </ThemeProvider>,
    );
    expect(screen.getByRole("textbox", { name: "Disabled" })).toBeDisabled();
    expect(screen.getByRole("textbox", { name: "Read only" })).toHaveAttribute("readonly");
    expect(screen.getAllByRole("button", { name: "Increase value" })).toHaveLength(2);
    for (const control of screen.getAllByRole("button", { name: "Increase value" }))
      expect(control).toBeDisabled();
    expect(screen.getByRole("textbox", { name: "Without controls" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByText("$")).toBeInTheDocument();
    expect(screen.getByText("kg")).toBeInTheDocument();
    expect(container.querySelector("[data-kx-input-number] > div")).toHaveClass(/size-lg/);
  });

  it("SSR renders formatted numeric input and one submitted native field", () => {
    const markup = renderToString(
      <Input.Number name="amount" aria-label="Amount" defaultValue={42} locale="en-US" />,
    );
    expect(markup).toContain('name="amount"');
    expect(markup.match(/name="amount"/g)).toHaveLength(1);
    expect(markup).toContain('value="42"');
  });

  it("renders the split layout in logical order without replacing the numeric core", () => {
    const { rerender } = render(
      <Input.Number aria-label="Quantity" defaultValue={5} controlsPosition="split" />,
    );
    const input = screen.getByRole("textbox", { name: "Quantity" });
    const down = screen.getByRole("button", { name: "Decrease value" });
    const up = screen.getByRole("button", { name: "Increase value" });
    expect(down.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(input.compareDocumentPosition(up) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(down);
    expect(input).toHaveValue("4");
    rerender(<Input.Number aria-label="Quantity" defaultValue={5} controlsPosition="end" />);
    expect(screen.getByRole("textbox", { name: "Quantity" })).toBe(input);
    expect(input).toHaveValue("4");
  });

  it("renders both controls at logical start and retains the value while changing layout", () => {
    const { rerender } = render(
      <Input.Number aria-label="Quantity" defaultValue={3} controlsPosition="start" />,
    );
    const input = screen.getByRole("textbox", { name: "Quantity" });
    const up = screen.getByRole("button", { name: "Increase value" });
    expect(up.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(up);
    expect(input).toHaveValue("4");
    rerender(<Input.Number aria-label="Quantity" defaultValue={3} controlsPosition="end" />);
    expect(screen.getByRole("textbox", { name: "Quantity" })).toBe(input);
    expect(input).toHaveValue("4");
    const updated = screen.getByRole("button", { name: "Increase value" });
    expect(input.compareDocumentPosition(updated) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("enforces either one-sided bound independently; the opposite direction remains available", () => {
    render(
      <>
        <Input.Number aria-label="Minimum only" min={5} defaultValue={5} />
        <Input.Number aria-label="Maximum only" max={10} defaultValue={10} />
      </>,
    );
    const minimum = screen.getByRole("textbox", { name: "Minimum only" });
    const maximum = screen.getByRole("textbox", { name: "Maximum only" });
    const minGroup = minimum.parentElement!;
    const maxGroup = maximum.parentElement!;
    expect(minGroup.querySelector('button[aria-label="Decrease value"]')).toBeDisabled();
    expect(minGroup.querySelector('button[aria-label="Increase value"]')).toBeEnabled();
    expect(maxGroup.querySelector('button[aria-label="Increase value"]')).toBeDisabled();
    expect(maxGroup.querySelector('button[aria-label="Decrease value"]')).toBeEnabled();
    fireEvent.click(minGroup.querySelector('button[aria-label="Increase value"]')!);
    fireEvent.click(maxGroup.querySelector('button[aria-label="Decrease value"]')!);
    expect(minimum).toHaveValue("6");
    expect(maximum).toHaveValue("9");
  });
});
