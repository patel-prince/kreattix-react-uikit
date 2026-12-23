import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "../ThemeProvider";
import { Box } from "./Box";

describe("Box", () => {
  it("renders as div by default and supports polymorphic as prop", () => {
    const { rerender } = render(<Box data-testid="box">Hello</Box>);
    expect(screen.getByTestId("box").tagName).toBe("DIV");
    expect(screen.getByTestId("box")).toHaveAttribute("data-kx-box");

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

  it("sets CSS variables for responsive spacing", () => {
    render(
      <Box data-testid="box" p={{ xs: 1, md: 4 }} m={{ sm: "auto" }}>
        Content
      </Box>,
    );

    const el = screen.getByTestId("box");
    expect(el.className).toContain("p-responsive");
    expect(el.className).toContain("m-responsive");
    expect(el.style.getPropertyValue("--kx-p-xs")).toBe("var(--kx-space-1)");
    expect(el.style.getPropertyValue("--kx-p-md")).toBe("var(--kx-space-4)");
    expect(el.style.getPropertyValue("--kx-m-sm")).toBe("auto");
    expect(el.style.getPropertyValue("--kx-p-sm")).toBe("");
  });

  it("applies border sides, colors, and styles", () => {
    render(
      <>
        <Box data-testid="default" border borderColor="primary" borderStyle="dashed">
          Default
        </Box>
        <Box data-testid="sides" borderTop borderBottom borderStart borderEnd>
          Sides
        </Box>
      </>,
    );

    const defaultBox = screen.getByTestId("default");
    expect(defaultBox.className).toContain("border");
    expect(defaultBox.className).toContain("borderColor-primary");
    expect(defaultBox.className).toContain("borderStyle-dashed");

    const sides = screen.getByTestId("sides");
    expect(sides.className).toContain("borderTop");
    expect(sides.className).toContain("borderBottom");
    expect(sides.className).toContain("borderStart");
    expect(sides.className).toContain("borderEnd");
  });

  it("applies text, display, cursor, overflow, and visuallyHidden classes", () => {
    render(
      <Box
        data-testid="box"
        color="inverse"
        shadow="lg"
        display="grid"
        cursor="pointer"
        textAlign="center"
        overflowX="auto"
        overflowY="hidden"
        visuallyHidden
      >
        Content
      </Box>,
    );

    const el = screen.getByTestId("box");
    expect(el.className).toContain("color-inverse");
    expect(el.className).toContain("shadow-lg");
    expect(el.className).toContain("display-grid");
    expect(el.className).toContain("cursor-pointer");
    expect(el.className).toContain("textAlign-center");
    expect(el.className).toContain("overflowX-auto");
    expect(el.className).toContain("overflowY-hidden");
    expect(el.className).toContain("visuallyHidden");
  });

  it("applies position, inset, and stacking classes", () => {
    render(
      <Box
        data-testid="box"
        position="absolute"
        top={0}
        right="auto"
        bottom="auto"
        left={0}
        inset={0}
        zIndex={20}
      >
        Content
      </Box>,
    );

    const el = screen.getByTestId("box");
    expect(el.className).toContain("position-absolute");
    expect(el.className).toContain("top-0");
    expect(el.className).toContain("right-auto");
    expect(el.className).toContain("bottom-auto");
    expect(el.className).toContain("left-0");
    expect(el.className).toContain("inset-0");
    expect(el.className).toContain("z-20");
  });

  it("supports asChild to merge props onto child element", () => {
    render(
      <Box asChild p={4} bg="surface" style={{ color: "red" }}>
        <a href="/home" className="child" style={{ opacity: 0.5 }}>
          Home
        </a>
      </Box>,
    );

    const link = screen.getByRole("link", { name: "Home" });
    expect(link.tagName).toBe("A");
    expect(link.className).toContain("p-4");
    expect(link.className).toContain("bg-surface");
    expect(link.className).toContain("child");
    expect(link).toHaveAttribute("data-kx-box");
    expect(link.style.color).toBe("red");
    expect(link.style.opacity).toBe("0.5");
  });

  it("merges the Box ref and the child ref with asChild", () => {
    const boxRef = createRef<HTMLAnchorElement>();
    const childRef = createRef<HTMLAnchorElement>();
    render(
      <Box asChild ref={boxRef} p={2}>
        <a href="/home" ref={childRef}>
          Home
        </a>
      </Box>,
    );

    const link = screen.getByRole("link", { name: "Home" });
    expect(boxRef.current).toBe(link);
    expect(childRef.current).toBe(link);
  });

  it("forwards refs, HTML props, and data attributes", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Box ref={ref} data-testid="box" aria-label="Panel" title="Tip" id="panel">
        Content
      </Box>,
    );

    const el = screen.getByTestId("box");
    expect(ref.current).toBe(el);
    expect(el).toHaveAttribute("aria-label", "Panel");
    expect(el).toHaveAttribute("title", "Tip");
    expect(el).toHaveAttribute("id", "panel");
  });

  it("falls back to a wrapper when asChild has no single element child", () => {
    const { container } = render(
      <Box asChild p={2}>
        <span>One</span>
        <span>Two</span>
      </Box>,
    );

    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.tagName).toBe("DIV");
    expect(wrapper.className).toContain("p-2");
  });

  it("reads default props from ThemeProvider", () => {
    render(
      <ThemeProvider components={{ Box: { defaultProps: { p: 4, radius: "md" } } }}>
        <Box data-testid="box">Content</Box>
      </ThemeProvider>,
    );

    const el = screen.getByTestId("box");
    expect(el.className).toContain("p-4");
    expect(el.className).toContain("radius-md");
  });
});
