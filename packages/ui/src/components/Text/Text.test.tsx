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
    expect(el.className).toContain("truncate");
    expect(el.className).toContain("clamp-2");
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
