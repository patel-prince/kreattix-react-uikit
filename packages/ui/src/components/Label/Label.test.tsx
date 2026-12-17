import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Label } from "./Label";
import { ThemeProvider } from "../ThemeProvider";

describe("Label", () => {
  it("renders a label with default md size", () => {
    render(<Label htmlFor="email">Email</Label>);
    const el = screen.getByText("Email");
    expect(el.tagName).toBe("LABEL");
    expect(el).toHaveAttribute("for", "email");
    expect(el.className).toContain("size-md");
  });

  it("supports required, disabled, and size", () => {
    render(
      <Label size="lg" required disabled>
        Username
      </Label>,
    );
    const el = screen.getByText("Username");
    expect(el.className).toContain("size-lg");
    expect(el.className).toContain("disabled");
    expect(el.textContent).toContain("*");
  });

  it("respects ThemeProvider Label defaultProps", () => {
    render(
      <ThemeProvider components={{ Label: { defaultProps: { size: "sm", required: true } } }}>
        <Label>Themed</Label>
      </ThemeProvider>,
    );
    const el = screen.getByText("Themed");
    expect(el.className).toContain("size-sm");
    expect(el.textContent).toContain("*");
  });
});
