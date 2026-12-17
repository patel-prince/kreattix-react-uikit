import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card } from "./Card";
import { ThemeProvider } from "../ThemeProvider";

describe("Card", () => {
  it("renders with default outlined variant and lg radius", () => {
    render(
      <Card data-testid="card">
        <Card.Header>Header</Card.Header>
        <Card.Body>Body</Card.Body>
        <Card.Footer>Footer</Card.Footer>
      </Card>,
    );
    const el = screen.getByTestId("card");
    expect(el.className).toContain("variant-outlined");
    expect(el.className).toContain("radius-lg");
    expect(screen.getByText("Header")).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.getByText("Footer")).toBeInTheDocument();
  });

  it("supports elevation, filled, padding, and hoverable", () => {
    render(
      <Card data-testid="card" variant="filled" elevation="md" padding="lg" hoverable>
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    const el = screen.getByTestId("card");
    expect(el.className).toContain("variant-filled");
    expect(el.className).toContain("shadow-md");
    expect(el.className).toContain("padding-lg");
    expect(el.className).toContain("hoverable");
  });

  it("respects ThemeProvider Card defaultProps", () => {
    render(
      <ThemeProvider components={{ Card: { defaultProps: { variant: "filled", padding: "sm" } } }}>
        <Card data-testid="card">Content</Card>
      </ThemeProvider>,
    );
    const el = screen.getByTestId("card");
    expect(el.className).toContain("variant-filled");
    expect(el.className).toContain("padding-sm");
  });
});
