import { useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./Input";
import { ThemeProvider } from "../ThemeProvider";
import { Form } from "../Form";

describe("Input", () => {
  it("renders with default outline variant and md size", () => {
    render(<Input placeholder="Enter name" />);
    const input = screen.getByPlaceholderText("Enter name");
    expect(input).toBeInTheDocument();
    expect(input.parentElement?.className).toContain("variant-outline");
    expect(input.parentElement?.className).toContain("size-md");
  });

  it("supports error, fullWidth, icons, and clearable", () => {
    const onClear = vi.fn();
    render(
      <Input
        placeholder="Search"
        variant="filled"
        size="lg"
        error
        fullWidth
        clearable
        value="hello"
        onChange={() => {}}
        onClear={onClear}
        startIcon={<span data-testid="start-icon" />}
      />,
    );
    const input = screen.getByPlaceholderText("Search");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.parentElement?.className).toContain("variant-filled");
    expect(input.parentElement?.className).toContain("size-lg");
    expect(input.parentElement?.className).toContain("fullWidth");
    expect(screen.getByTestId("start-icon")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Clear input" }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("clears uncontrolled values", () => {
    const onClear = vi.fn();
    render(<Input placeholder="Uncontrolled" clearable onClear={onClear} />);

    const input = screen.getByPlaceholderText("Uncontrolled");
    fireEvent.change(input, { target: { value: "hello" } });
    fireEvent.click(screen.getByRole("button", { name: "Clear input" }));

    expect(input).toHaveValue("");
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("clears controlled values through native onChange and calls onClear once", () => {
    const onChange = vi.fn();
    const onClear = vi.fn();
    function Controlled() {
      const [value, setValue] = useState("hello");
      return (
        <Input
          aria-label="Query"
          clearable
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            setValue(event.target.value);
          }}
          onClear={onClear}
        />
      );
    }
    render(<Controlled />);
    fireEvent.click(screen.getByRole("button", { name: "Clear input" }));
    expect(screen.getByRole("textbox", { name: "Query" })).toHaveValue("");
    expect(onChange).toHaveBeenCalledExactlyOnceWith("");
    expect(onClear).toHaveBeenCalledOnce();
    expect(screen.queryByRole("button", { name: "Clear input" })).not.toBeInTheDocument();
  });

  it("does not override a controlled parent that rejects clearing", () => {
    render(<Input aria-label="Query" clearable value="retained" onChange={() => {}} />);
    const input = screen.getByRole("textbox", { name: "Query" });
    fireEvent.click(screen.getByRole("button", { name: "Clear input" }));
    expect(input).toHaveValue("retained");
    expect(screen.getByRole("button", { name: "Clear input" })).toBeInTheDocument();
  });

  it("does not show a clear action for read-only or disabled fields or incompatible types", () => {
    const { rerender } = render(
      <Input aria-label="Query" defaultValue="hello" clearable readOnly />,
    );
    expect(screen.getByRole("textbox", { name: "Query" })).toHaveAttribute("readonly");
    expect(screen.queryByRole("button", { name: "Clear input" })).toBeNull();
    rerender(<Input aria-label="Query" defaultValue="hello" clearable disabled />);
    expect(screen.queryByRole("button", { name: "Clear input" })).toBeNull();
    rerender(<Input aria-label="Query" type="checkbox" value="hello" clearable />);
    expect(screen.queryByRole("button", { name: "Clear input" })).toBeNull();
  });

  it("resynchronizes clear visibility after native form reset", async () => {
    render(
      <form data-testid="form">
        <Input aria-label="Query" defaultValue="" clearable />
        <button type="reset">Reset</button>
      </form>,
    );
    const input = screen.getByRole("textbox", { name: "Query" });
    fireEvent.change(input, { target: { value: "hello" } });
    expect(screen.getByRole("button", { name: "Clear input" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Clear input" })).not.toBeInTheDocument(),
    );
    expect(input).toHaveValue("");
  });

  it("does not show clear for a browser-sanitized number value", () => {
    render(<Input aria-label="Number" type="number" defaultValue="invalid" clearable />);
    expect(screen.getByRole("spinbutton", { name: "Number" })).toHaveValue(null);
    expect(screen.queryByRole("button", { name: "Clear input" })).not.toBeInTheDocument();
  });

  it("keeps a stable native ref and honors React 19 callback cleanup", () => {
    const cleanup = vi.fn();
    const ref = vi.fn((node: HTMLInputElement | null) => (node ? cleanup : undefined));
    const { rerender, unmount } = render(<Input aria-label="Query" ref={ref} />);
    const input = screen.getByRole("textbox", { name: "Query" });
    expect(ref).toHaveBeenCalledExactlyOnceWith(input);
    rerender(<Input aria-label="Query" ref={ref} variant="filled" />);
    expect(ref).toHaveBeenCalledTimes(1);
    unmount();
    expect(cleanup).toHaveBeenCalledOnce();
  });

  it("clears a controlled Form.Item field using its normal change callback", async () => {
    const onFinish = vi.fn();
    render(
      <Form initialValues={{ query: "hello" }} onFinish={onFinish}>
        <Form.Item name="query">
          <Input aria-label="Query" clearable />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );
    const input = screen.getByRole("textbox", { name: "Query" });
    expect(input).toHaveValue("hello");
    fireEvent.click(screen.getByRole("button", { name: "Clear input" }));
    expect(input).toHaveValue("");
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(onFinish).toHaveBeenCalledWith({ query: "" }));
  });
  it("respects ThemeProvider Input defaultProps", () => {
    render(
      <ThemeProvider components={{ Input: { defaultProps: { variant: "ghost", size: "sm" } } }}>
        <Input placeholder="Themed" />
      </ThemeProvider>,
    );
    const input = screen.getByPlaceholderText("Themed");
    expect(input.parentElement?.className).toContain("variant-ghost");
    expect(input.parentElement?.className).toContain("size-sm");
  });
});
