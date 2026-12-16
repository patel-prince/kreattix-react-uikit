import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Container } from "./Container";
import { ThemeProvider } from "../ThemeProvider";

describe("Container", () => {
  it("renders with default responsive container class", () => {
    render(<Container data-testid="container">Content</Container>);
    const el = screen.getByTestId("container");
    expect(el.className).toContain("container");
  });

  it("supports custom size", () => {
    render(
      <Container data-testid="container" size="sm">
        Content
      </Container>,
    );
    const el = screen.getByTestId("container");
    expect(el.className).toContain("size-sm");
  });

  it("respects ThemeProvider Container defaultProps", () => {
    render(
      <ThemeProvider components={{ Container: { defaultProps: { size: "xl" } } }}>
        <Container data-testid="container">Content</Container>
      </ThemeProvider>,
    );
    const el = screen.getByTestId("container");
    expect(el.className).toContain("size-xl");
  });
});
