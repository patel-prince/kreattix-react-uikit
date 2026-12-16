import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Stack } from "./Stack";
import { ThemeProvider } from "../ThemeProvider";

describe("Stack", () => {
  it("renders children vertically by default", () => {
    render(
      <Stack data-testid="stack">
        <span>One</span>
        <span>Two</span>
      </Stack>,
    );
    const el = screen.getByTestId("stack");
    expect(el.className).toContain("direction-column");
    expect(el.className).toContain("gap-3");
  });

  it("supports horizontal direction and custom gap", () => {
    render(
      <Stack data-testid="stack" direction="horizontal" gap={6} align="center" justify="between">
        <span>One</span>
        <span>Two</span>
      </Stack>,
    );
    const el = screen.getByTestId("stack");
    expect(el.className).toContain("direction-row");
    expect(el.className).toContain("gap-6");
    expect(el.className).toContain("align-center");
    expect(el.className).toContain("justify-between");
  });

  it("renders dividers between children", () => {
    render(
      <Stack divider={<hr data-testid="divider" />}>
        <span>One</span>
        <span>Two</span>
        <span>Three</span>
      </Stack>,
    );
    expect(screen.getAllByTestId("divider")).toHaveLength(2);
  });

  it("respects ThemeProvider Stack defaultProps", () => {
    render(
      <ThemeProvider components={{ Stack: { defaultProps: { direction: "horizontal", gap: 4 } } }}>
        <Stack data-testid="stack">
          <span>One</span>
        </Stack>
      </ThemeProvider>,
    );
    const el = screen.getByTestId("stack");
    expect(el.className).toContain("direction-row");
    expect(el.className).toContain("gap-4");
  });
});
