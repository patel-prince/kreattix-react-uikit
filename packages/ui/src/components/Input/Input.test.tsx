import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./Input";
import { ThemeProvider } from "../ThemeProvider";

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
