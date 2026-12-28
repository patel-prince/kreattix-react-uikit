import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Display } from "./Display";
import { ThemeProvider } from "../ThemeProvider";
import { Text } from "../Text";

describe("Display", () => {
  it("renders a neutral div with display defaults", () => {
    render(<Display>42</Display>);
    const el = screen.getByText("42");
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("size-5xl");
    expect(el.className).toContain("weight-bold");
    expect(screen.queryByRole("heading")).toBeNull();
  });

  it("renders the requested semantic element and forwards refs, className and style", () => {
    const ref = createRef<HTMLHeadingElement>();
    render(
      <Display as="h1" ref={ref} size={5} className="custom" style={{ color: "red" }}>
        Hero
      </Display>,
    );
    const el = screen.getByRole("heading", { level: 1 });
    expect(ref.current).toBe(el);
    expect(el.className).toContain("size-8xl");
    expect(el.className).toContain("custom");
    expect(el.style.color).toBe("red");
  });

  it("supports theme defaults with explicit prop precedence", () => {
    render(
      <ThemeProvider components={{ Display: { defaultProps: { size: 3, weight: "medium" } } }}>
        <Display>Themed</Display>
        <Display size={1}>Override</Display>
      </ThemeProvider>,
    );
    expect(screen.getByText("Themed").className).toContain("size-6xl");
    expect(screen.getByText("Override").className).toContain("size-4xl");
    expect(screen.getByText("Override").className).toContain("weight-medium");
  });

  it("maps numeric theme breakpoint defaults using shared tokens", () => {
    render(
      <ThemeProvider components={{ Display: { defaultProps: { size: { xs: 1, md: 5 } } } }}>
        <Display>Responsive theme</Display>
      </ThemeProvider>,
    );
    const el = screen.getByText("Responsive theme");
    expect(el.style.getPropertyValue("--kx-typography-size-xs")).toContain("2.25rem");
    expect(el.style.getPropertyValue("--kx-typography-size-md")).toContain("6rem");
    expect(el.className).not.toContain("size-5xl");
  });

  it("shares responsive typography with default fallback and no extra wrapper", () => {
    render(
      <Display
        as="h2"
        size={{ md: 4 }}
        weight={{ md: "medium" }}
        align={{ xs: "start", md: "end" }}
        family={{ md: "mono" }}
        transform={{ md: "uppercase" }}
        lineHeight="relaxed"
        letterSpacing="wide"
      >
        Metric{" "}
        <Text as="span" size="sm">
          detail
        </Text>
      </Display>,
    );
    const el = screen.getByRole("heading", { level: 2 });
    expect(el.className).toContain("size-5xl");
    expect(el.className).toContain("weight-bold");
    expect(el.style.getPropertyValue("--kx-typography-size-md")).toContain("4.5rem");
    expect(el.style.getPropertyValue("--kx-typography-weight-md")).toBe("500");
    expect(el.style.getPropertyValue("--kx-typography-align-md")).toBe("end");
    expect(el.style.getPropertyValue("--kx-typography-family-md")).toBe("var(--kx-font-mono)");
    expect(el.style.getPropertyValue("--kx-typography-transform-md")).toBe("uppercase");
    expect(el.className).toContain("lineHeight-relaxed");
    expect(el.className).toContain("letterSpacing-wide");
    expect(screen.getByText("detail").parentElement).toBe(el);
  });

  it("combines decoration and handles clamp/ellipsis precedence", () => {
    render(
      <Display italic underline strikethrough truncate lineClamp={{ md: 2, xl: "none" }}>
        Long title
      </Display>,
    );
    const el = screen.getByText("Long title");
    expect(el.className).toContain("italic");
    expect(el.className).toContain("underline");
    expect(el.className).toContain("strikethrough");
    expect(el.className).toContain("truncate");
    expect(el.style.getPropertyValue("--kx-typography-clamp-md")).toBe("2");
    expect(el.style.getPropertyValue("--kx-typography-clamp-overflow-xl")).toBe("visible");
  });

  it("supports the Box asChild slot without adding a wrapper", () => {
    render(
      <Display asChild size={1}>
        <a href="#details">Details</a>
      </Display>,
    );
    const el = screen.getByRole("link", { name: "Details" });
    expect(el.className).toContain("size-4xl");
    expect(el).toHaveAttribute("href", "#details");
  });
});
