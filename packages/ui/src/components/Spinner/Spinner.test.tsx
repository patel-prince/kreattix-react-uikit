import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Spinner } from "./Spinner";
import { ThemeProvider } from "../ThemeProvider";

describe("Spinner", () => {
  it("renders status role with default md size and primary color", () => {
    render(<Spinner />);
    const el = screen.getByRole("status", { name: "Loading" });
    expect(el.className).toContain("size-md");
    expect(el.className).toContain("color-primary");
  });

  it("supports custom size, color, and label", () => {
    render(<Spinner size="lg" color="success" label="Saving..." />);
    const el = screen.getByRole("status", { name: "Saving..." });
    expect(el.className).toContain("size-lg");
    expect(el.className).toContain("color-success");
  });

  it("respects ThemeProvider Spinner defaultProps", () => {
    render(
      <ThemeProvider components={{ Spinner: { defaultProps: { size: "xl", color: "danger" } } }}>
        <Spinner />
      </ThemeProvider>,
    );
    const el = screen.getByRole("status");
    expect(el.className).toContain("size-xl");
    expect(el.className).toContain("color-danger");
  });
});
