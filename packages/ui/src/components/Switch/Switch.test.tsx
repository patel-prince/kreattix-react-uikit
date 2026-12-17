import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Switch } from "./Switch";
import { ThemeProvider } from "../ThemeProvider";

describe("Switch", () => {
  it("renders switch with label and handles toggle", () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Notifications" onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole("switch");
    expect(sw).not.toBeChecked();
    fireEvent.click(sw);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("supports size, color, and labelPosition", () => {
    render(<Switch label="Dark Mode" size="lg" color="success" labelPosition="start" />);
    const label = screen.getByText("Dark Mode").closest("label");
    expect(label?.className).toContain("size-lg");
    expect(label?.className).toContain("color-success");
  });

  it("respects ThemeProvider Switch defaultProps", () => {
    render(
      <ThemeProvider components={{ Switch: { defaultProps: { size: "sm", color: "warning" } } }}>
        <Switch label="Themed" />
      </ThemeProvider>,
    );
    const label = screen.getByText("Themed").closest("label");
    expect(label?.className).toContain("size-sm");
    expect(label?.className).toContain("color-warning");
  });
});
