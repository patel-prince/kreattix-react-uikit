import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Box } from "./Box";

describe("Box", () => {
  it("renders as div by default and supports polymorphic as prop", () => {
    const { rerender } = render(<Box data-testid="box">Hello</Box>);
    expect(screen.getByTestId("box").tagName).toBe("DIV");

    rerender(
      <Box as="section" data-testid="box">
        Hello
      </Box>,
    );
    expect(screen.getByTestId("box").tagName).toBe("SECTION");
  });

  it("applies spacing, surface, and size tokens", () => {
    render(
      <Box data-testid="box" p={4} bg="surface" radius="md" minH="screen" w="full">
        Content
      </Box>,
    );

    const el = screen.getByTestId("box");
    expect(el.className).toContain("p-4");
    expect(el.className).toContain("minH-screen");
    expect(el.className).toContain("bg-surface");
    expect(el.className).toContain("radius-md");
    expect(el.className).toContain("w-full");
  });

  it("supports asChild to merge props onto child element", () => {
    render(
      <Box asChild p={4} bg="surface">
        <a href="/home">Home</a>
      </Box>,
    );

    const link = screen.getByRole("link", { name: "Home" });
    expect(link.tagName).toBe("A");
    expect(link.className).toContain("p-4");
    expect(link.className).toContain("bg-surface");
  });
});
