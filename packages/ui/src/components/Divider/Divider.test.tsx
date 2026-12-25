import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Divider } from "./Divider";
import { ThemeProvider } from "../ThemeProvider";

describe("Divider", () => {
  it("renders horizontal separator by default", () => {
    render(<Divider />);
    const el = screen.getByRole("separator");
    expect(el).toHaveAttribute("aria-orientation", "horizontal");
    expect(el.className).toContain("horizontal");
  });
  it("supports vertical orientation, variant, and color", () => {
    render(<Divider orientation="vertical" variant="dashed" color="primary" label="Ignored" />);
    const el = screen.getByRole("separator");
    expect(el).toHaveAttribute("aria-orientation", "vertical");
    expect(el.className).toContain("vertical");
    expect(el.className).toContain("variant-dashed");
    expect(el.className).toContain("color-primary");
    expect(el).not.toHaveTextContent("Ignored");
  });
  it("renders and names horizontal separator labels including zero", () => {
    render(
      <>
        <Divider label="OR" labelPosition="start" />
        <Divider label={0} />
      </>,
    );
    const el = screen.getByRole("separator", { name: "OR" });
    expect(el.textContent).toBe("OR");
    expect(el.className).toContain("withLabel");
    expect(el.className).toContain("label-start");
    expect(screen.getByRole("separator", { name: "0" })).toHaveTextContent("0");
  });
  it("ignores empty and boolean labels and honors explicit accessible names", () => {
    render(
      <>
        <Divider label={false} data-testid="false" />
        <Divider label="" data-testid="empty" />
        <Divider label={<strong>Icon</strong>} aria-label="Section" />
      </>,
    );
    for (const id of ["false", "empty"])
      expect(screen.getByTestId(id).className).not.toContain("withLabel");
    expect(screen.getByRole("separator", { name: "Section" })).toHaveTextContent("Icon");
  });
  it("respects ThemeProvider defaults and explicit overrides", () => {
    render(
      <ThemeProvider
        components={{ Divider: { defaultProps: { variant: "dotted", color: "success" } } }}
      >
        <Divider data-testid="default" />
        <Divider variant="solid" color="danger" data-testid="override" />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("default").className).toContain("variant-dotted");
    expect(screen.getByTestId("default").className).toContain("color-success");
    expect(screen.getByTestId("override").className).toContain("variant-solid");
    expect(screen.getByTestId("override").className).toContain("color-danger");
  });
  it("preserves Box sizing, responsive spacing, refs, and semantic native hr", () => {
    const ref = createRef<HTMLHRElement>();
    render(
      <Divider
        as="hr"
        ref={ref}
        className="custom"
        label="Ignored"
        w={200}
        my={{ xs: 2, md: 4 }}
      />,
    );
    const el = screen.getByRole("separator");
    expect(el.tagName).toBe("HR");
    expect(ref.current).toBe(el);
    expect(el.textContent).toBe("");
    expect(el.className).toContain("custom");
    expect(el.className).toContain("w-200");
    expect(el.style.getPropertyValue("--kx-my-md")).toBe("var(--kx-space-4)");
  });
  it("supports asChild without wrapping or replacing the caller's element", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Divider asChild label="OR">
        <span ref={ref} className="slot" data-testid="slot" />
      </Divider>,
    );
    const el = screen.getByRole("separator", { name: "OR" });
    expect(ref.current).toBe(el);
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toContain("slot");
    expect(el).toHaveTextContent("OR");
    expect(el.parentElement?.children).toHaveLength(1);
  });
  it("allows decorative dividers and preserves an explicit accessible name", () => {
    render(
      <>
        <Divider aria-hidden="true" data-testid="decorative" />
        <Divider label="OR" aria-label="Alternative" />
      </>,
    );
    expect(screen.getByTestId("decorative")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("separator", { name: "Alternative" })).toHaveTextContent("OR");
  });
});
