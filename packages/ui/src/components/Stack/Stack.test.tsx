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

  it("delegates responsive direction, layout and zero gap to Flex", () => {
    render(
      <Stack
        data-testid="stack"
        direction={{ md: "horizontal" }}
        gap={{ xs: 0, sm: 3 }}
        align={{ sm: "center" }}
        justify={{ lg: "between" }}
        wrap={{ md: "wrap" }}
        alignContent={{ xl: "stretch" }}
      />,
    );
    const el = screen.getByTestId("stack");
    expect(el.className).toContain("direction-column");
    expect(el.className).toContain("direction-md-row");
    expect(el.style.getPropertyValue("--kx-gap-xs")).toBe("0px");
    expect(el.style.getPropertyValue("--kx-flex-align-sm")).toBe("center");
    expect(el.style.getPropertyValue("--kx-flex-justify-lg")).toBe("space-between");
    expect(el.style.getPropertyValue("--kx-flex-wrap-md")).toBe("wrap");
    expect(el.style.getPropertyValue("--kx-flex-alignContent-xl")).toBe("stretch");
  });

  it("does not render trailing dividers or separators for null and false children", () => {
    const { container, rerender } = render(
      <Stack divider={<div data-testid="separator">/</div>}>
        <span>One</span>
        {false}
        {null}
        <span>Two</span>
      </Stack>,
    );
    expect(container.querySelectorAll("[data-kx-stack-divider]")).toHaveLength(1);
    expect(screen.getByTestId("separator")).toBeInTheDocument();
    rerender(
      <Stack divider={<div />}>
        <span>One</span>
      </Stack>,
    );
    expect(container.querySelectorAll("[data-kx-stack-divider]")).toHaveLength(0);
  });

  it("allows numeric divider content and ignores empty boolean nodes", () => {
    const { container, rerender } = render(
      <Stack divider={0}>
        <span>One</span>
        <span>Two</span>
      </Stack>,
    );
    expect(container.querySelector("[data-kx-stack-divider]")).toHaveTextContent("0");
    rerender(
      <Stack divider={false}>
        <span>One</span>
        <span>Two</span>
      </Stack>,
    );
    expect(container.querySelectorAll("[data-kx-stack-divider]")).toHaveLength(0);
  });
});
