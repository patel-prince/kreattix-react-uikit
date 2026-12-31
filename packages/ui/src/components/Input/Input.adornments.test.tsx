import { useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Input } from "./Input";

describe("Input adornments and count", () => {
  it("renders independent prefix and suffix content without replacing either icon", () => {
    render(
      <Input
        aria-label="Amount"
        startIcon={<span data-testid="start-icon" />}
        endIcon={<span data-testid="end-icon" />}
        prefix={0}
        suffix="kg"
        classNames={{ prefix: "custom-prefix", suffix: "custom-suffix" }}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Amount" });
    expect(input.previousElementSibling).toHaveTextContent("0");
    expect(input.previousElementSibling).toHaveClass("custom-prefix");
    expect(input.nextElementSibling).toHaveTextContent("kg");
    expect(input.nextElementSibling).toHaveClass("custom-suffix");
    expect(screen.getByTestId("start-icon")).toBeInTheDocument();
    expect(screen.getByTestId("end-icon")).toBeInTheDocument();
    expect(input).not.toHaveAttribute("prefix");
    expect(input).not.toHaveAttribute("suffix");
  });

  it("shows the native value length and maxLength, preserves descriptions, and updates on clear", () => {
    render(
      <>
        <p id="hint">Describe the item</p>
        <Input
          aria-label="Description"
          aria-describedby="hint"
          defaultValue="abc"
          maxLength={10}
          showCount
          clearable
        />
      </>,
    );
    const input = screen.getByRole("textbox", { name: "Description" });
    expect(screen.getByText("3 / 10")).toBeInTheDocument();
    expect(input).toHaveAccessibleDescription("Describe the item 3 / 10");
    fireEvent.change(input, { target: { value: "hello" } });
    expect(screen.getByText("5 / 10")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear input" }));
    expect(screen.getByText("0 / 10")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("reflects controlled value changes and does not count rejected input changes", () => {
    const { rerender } = render(
      <Input aria-label="Description" value="a" onChange={() => {}} showCount />,
    );
    expect(screen.getByText("1")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox", { name: "Description" }), {
      target: { value: "rejected" },
    });
    expect(screen.getByText("1")).toBeInTheDocument();
    rerender(<Input aria-label="Description" value="updated" onChange={() => {}} showCount />);
    expect(screen.getByText("7")).toBeInTheDocument();
  });

  it("resynchronizes count after native form reset, including when clearable is false", async () => {
    render(
      <form>
        <Input aria-label="Description" defaultValue="hi" showCount maxLength={20} />
        <button type="reset">Reset</button>
      </form>,
    );
    fireEvent.change(screen.getByRole("textbox", { name: "Description" }), {
      target: { value: "hello" },
    });
    expect(screen.getByText("5 / 20")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(screen.getByText("2 / 20")).toBeInTheDocument());
  });

  it("does not show a count by default or on unsupported input types", () => {
    const { rerender } = render(<Input aria-label="Example" defaultValue="abc" />);
    expect(screen.getByRole("textbox")).not.toHaveAttribute("aria-describedby");
    rerender(<Input type="number" aria-label="Example" defaultValue="123" showCount />);
    expect(screen.getByRole("spinbutton")).not.toHaveAttribute("aria-describedby");
  });

  it("updates when showCount is enabled after typing an uncontrolled value", () => {
    function Example() {
      const [show, setShow] = useState(false);
      return (
        <>
          <Input aria-label="Example" showCount={show} />
          <button onClick={() => setShow(true)}>Count</button>
        </>
      );
    }
    render(<Example />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "hello" } });
    fireEvent.click(screen.getByRole("button", { name: "Count" }));
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("server-renders the count and adornments with a matching described-by id", () => {
    const html = renderToString(
      <Input
        aria-label="Amount"
        defaultValue="10"
        prefix="$"
        suffix="USD"
        maxLength={5}
        showCount
      />,
    );
    const id = html.match(/aria-describedby="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain('id="' + id + '"');
    expect(html).toContain("$");
    expect(html).toContain("USD");
    expect(html).toContain(" / 5");
  });
});
