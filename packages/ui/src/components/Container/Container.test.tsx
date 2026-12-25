import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Container, type ContainerSize } from "./Container";
import { ThemeProvider } from "../ThemeProvider";

describe("Container", () => {
  it("renders with default responsive container class and DOM attributes", () => {
    render(
      <Container data-testid="container" id="main-content" className="custom">
        Content
      </Container>,
    );
    const el = screen.getByTestId("container");
    expect(el.className).toContain("container");
    expect(el.className).toContain("custom");
    expect(el).toHaveAttribute("id", "main-content");
    expect(el).not.toHaveAttribute("size");
    expect(el).toHaveTextContent("Content");
  });

  it.each<ContainerSize>(["sm", "md", "lg", "xl", "2xl", "fluid", "full"])(
    "supports size %s",
    (size) => {
      render(
        <Container data-testid="container" size={size}>
          Content
        </Container>,
      );
      const el = screen.getByTestId("container");
      expect(el.className).toContain("size-" + size);
      expect(el).not.toHaveAttribute("size");
    },
  );

  it("respects ThemeProvider Container defaultProps and explicit overrides", () => {
    render(
      <ThemeProvider components={{ Container: { defaultProps: { size: "xl" } } }}>
        <Container data-testid="container">Content</Container>
        <Container size="full" data-testid="override">
          Content
        </Container>
      </ThemeProvider>,
    );
    expect(screen.getByTestId("container").className).toContain("size-xl");
    expect(screen.getByTestId("override").className).toContain("size-full");
    expect(screen.getByTestId("override").className).not.toContain("size-xl");
  });

  it("supports Box utility props, including zero and responsive values", () => {
    render(<Container data-testid="container" size="md" px={{ xs: 0, md: 6 }} mx={0} maxW={300} />);
    const el = screen.getByTestId("container");
    expect(el.className).toContain("maxW-300");
    expect(el.className).toContain("mx-0");
    expect(el.style.getPropertyValue("--kx-px-xs")).toBe("0px");
    expect(el.style.getPropertyValue("--kx-px-md")).toBe("var(--kx-space-6)");
  });

  it("preserves semantic element and refs through Box", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Container as="main" ref={ref} data-testid="main">
        Main content
      </Container>,
    );
    expect(ref.current).toBe(screen.getByRole("main"));
  });

  it("supports asChild without adding a wrapper", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Container asChild ref={ref} size="fluid">
        <div data-testid="child" className="child">
          Slotted
        </div>
      </Container>,
    );
    const child = screen.getByTestId("child");
    expect(ref.current).toBe(child);
    expect(child.className).toContain("size-fluid");
    expect(child.className).toContain("child");
    expect(child.parentElement?.children).toHaveLength(1);
  });
});
