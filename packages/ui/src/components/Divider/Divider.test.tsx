import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Divider } from "./Divider";
import { ThemeProvider } from "../ThemeProvider";

describe("Divider", () => {
  it("renders horizontal separator by default", () => {
    render(<Divider />);
    const el = screen.getByRole("separator");
    expect(el.getAttribute("aria-orientation")).toBe("horizontal");
    expect(el.className).toContain("horizontal");
  });

  it("supports vertical orientation, variant, and color", () => {
    render(<Divider orientation="vertical" variant="dashed" color="primary" />);
    const el = screen.getByRole("separator");
    expect(el.getAttribute("aria-orientation")).toBe("vertical");
    expect(el.className).toContain("vertical");
    expect(el.className).toContain("variant-dashed");
    expect(el.className).toContain("color-primary");
  });

  it("renders label in horizontal divider", () => {
    render(<Divider label="OR" labelPosition="start" />);
    const el = screen.getByRole("separator");
    expect(el.textContent).toBe("OR");
    expect(el.className).toContain("withLabel");
    expect(el.className).toContain("label-start");
  });

  it("respects ThemeProvider Divider defaultProps", () => {
    render(
      <ThemeProvider
        components={{ Divider: { defaultProps: { variant: "dotted", color: "success" } } }}
      >
        <Divider />
      </ThemeProvider>,
    );
    const el = screen.getByRole("separator");
    expect(el.className).toContain("variant-dotted");
    expect(el.className).toContain("color-success");
  });
});
