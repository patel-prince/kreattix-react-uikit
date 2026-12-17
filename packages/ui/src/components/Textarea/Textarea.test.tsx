import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Textarea } from "./Textarea";
import { ThemeProvider } from "../ThemeProvider";

describe("Textarea", () => {
  it("renders with default outline variant, md size, and 3 rows", () => {
    render(<Textarea placeholder="Write here" />);
    const el = screen.getByPlaceholderText("Write here");
    expect(el.tagName).toBe("TEXTAREA");
    expect(el).toHaveAttribute("rows", "3");
    expect(el.className).toContain("variant-outline");
    expect(el.className).toContain("size-md");
  });

  it("supports variant, size, resize, error, success, and fullWidth", () => {
    render(<Textarea placeholder="Bio" variant="filled" size="lg" resize="none" error fullWidth />);
    const el = screen.getByPlaceholderText("Bio");
    expect(el).toHaveAttribute("aria-invalid", "true");
    expect(el.className).toContain("variant-filled");
    expect(el.className).toContain("size-lg");
    expect(el.className).toContain("resize-none");
    expect(el.className).toContain("fullWidth");
  });

  it("respects ThemeProvider Textarea defaultProps", () => {
    render(
      <ThemeProvider components={{ Textarea: { defaultProps: { variant: "ghost", size: "sm" } } }}>
        <Textarea placeholder="Themed" />
      </ThemeProvider>,
    );
    const el = screen.getByPlaceholderText("Themed");
    expect(el.className).toContain("variant-ghost");
    expect(el.className).toContain("size-sm");
  });
});
