import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Text } from "./Text";
import { ThemeProvider } from "../ThemeProvider";

describe("Text", () => {
  it("renders a paragraph with default md size", () => {
    render(<Text>Hello world</Text>);
    const el = screen.getByText("Hello world");
    expect(el.tagName).toBe("P");
    expect(el.className).toContain("size-md");
  });

  it("supports size, weight, align, family, truncate, and lineClamp", () => {
    render(
      <Text as="span" size="lg" weight="bold" align="center" family="mono" truncate lineClamp={2}>
        Styled text
      </Text>,
    );
    const el = screen.getByText("Styled text");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("size-lg");
    expect(el.className).toContain("weight-bold");
    expect(el.className).toContain("align-center");
    expect(el.className).toContain("family-mono");
    expect(el.className).not.toContain("truncate");
    expect(el.className).toContain("clamp-2");
  });

  it("applies both decorations and single-line truncation when requested", () => {
    render(
      <Text underline strikethrough truncate as="span">
        Decorated text
      </Text>,
    );
    const el = screen.getByText("Decorated text");
    expect(el.className).toContain("underline");
    expect(el.className).toContain("strikethrough");
    expect(el.className).toContain("truncate");
    expect(el.className).not.toContain("lineClamp");
  });

  it("resolves only explicit responsive typography values and supports clamp reset", () => {
    render(
      <Text
        size={{ md: "xl" }}
        align={{ xs: "start", lg: "end" }}
        lineHeight={{ md: "relaxed" }}
        letterSpacing="wide"
        lineClamp={{ xs: 2, xl: "none" }}
      >
        Responsive
      </Text>,
    );
    const el = screen.getByText("Responsive");
    expect(el.className).toContain("size-md");
    expect(el.className).toContain("size-responsive-md");
    expect(el.style.getPropertyValue("--kx-typography-size-md")).toContain("1.25rem");
    expect(el.style.getPropertyValue("--kx-typography-align-lg")).toBe("end");
    expect(el.style.getPropertyValue("--kx-typography-clamp-xl")).toBe("none");
    expect(el.style.getPropertyValue("--kx-typography-clamp-overflow-xl")).toBe("visible");
    expect(el.className).toContain("letterSpacing-wide");
  });

  it("respects ThemeProvider Text defaultProps", () => {
    render(
      <ThemeProvider components={{ Text: { defaultProps: { size: "sm", weight: "medium" } } }}>
        <Text>Themed text</Text>
      </ThemeProvider>,
    );
    const el = screen.getByText("Themed text");
    expect(el.className).toContain("size-sm");
    expect(el.className).toContain("weight-medium");
  });
});
