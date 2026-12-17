import { fireEvent, render, screen } from "@testing-library/react";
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
});
