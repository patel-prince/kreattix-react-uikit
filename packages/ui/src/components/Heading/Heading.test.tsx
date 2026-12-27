import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Heading } from "./Heading";
import { ThemeProvider } from "../ThemeProvider";

describe("Heading", () => {
  it("renders h2 with 2xl size by default", () => {
    render(<Heading>Title</Heading>);
    const el = screen.getByRole("heading", { level: 2 });
    expect(el.tagName).toBe("H2");
    expect(el.className).toContain("size-2xl");
    expect(el.className).toContain("weight-semibold");
  });

  it("maps level to semantic tag and default size", () => {
    render(<Heading level={1}>Main Title</Heading>);
    const el = screen.getByRole("heading", { level: 1 });
    expect(el.tagName).toBe("H1");
    expect(el.className).toContain("size-3xl");
  });

  it("supports custom size, weight, align, and truncate", () => {
    render(
      <Heading level={3} size="4xl" weight="extrabold" align="center" truncate>
        Custom
      </Heading>,
    );
    const el = screen.getByRole("heading", { level: 3 });
    expect(el.className).toContain("size-4xl");
    expect(el.className).toContain("weight-extrabold");
    expect(el.className).toContain("align-center");
    expect(el.className).toContain("truncate");
  });

  it("respects ThemeProvider Heading defaultProps", () => {
    render(
      <ThemeProvider components={{ Heading: { defaultProps: { level: 4, weight: "medium" } } }}>
        <Heading>Themed</Heading>
      </ThemeProvider>,
    );
    const el = screen.getByRole("heading", { level: 4 });
    expect(el.className).toContain("weight-medium");
  });
  it("gives lineClamp precedence over truncate and preserves semantic override", () => {
    render(
      <Heading as="h4" level={2} truncate lineClamp={2}>
        Title
      </Heading>,
    );
    const el = screen.getByRole("heading", { level: 4 });
    expect(el.className).toContain("size-2xl");
    expect(el.className).toContain("clamp-2");
    expect(el.className).not.toContain("truncate");
  });
  it("preserves semantic level and defaults before a responsive override", () => {
    render(
      <Heading
        level={1}
        size={{ md: "4xl" }}
        weight={{ md: "bold" }}
        align={{ xs: "start", lg: "end" }}
        lineHeight={{ md: "relaxed" }}
        letterSpacing="wide"
        family={{ md: "mono" }}
        transform={{ md: "uppercase" }}
        truncate
        lineClamp={{ md: 3, xl: "none" }}
      >
        Responsive heading
      </Heading>,
    );
    const el = screen.getByRole("heading", { level: 1 });
    expect(el.className).toContain("size-3xl");
    expect(el.className).toContain("weight-semibold");
    expect(el.className).toContain("truncate");
    expect(el.style.getPropertyValue("--kx-typography-size-md")).toContain("2.25rem");
    expect(el.style.getPropertyValue("--kx-typography-weight-md")).toBe("700");
    expect(el.style.getPropertyValue("--kx-typography-align-lg")).toBe("end");
    expect(el.style.getPropertyValue("--kx-typography-clamp-overflow-xl")).toBe("visible");
    expect(el.style.getPropertyValue("--kx-typography-family-md")).toBe("var(--kx-font-mono)");
    expect(el.className).toContain("letterSpacing-wide");
  });
});
