import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Label } from "./Label";
import { ThemeProvider } from "../ThemeProvider";

describe("Label", () => {
  it("keeps a native label and its original default font size and weight", () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <input id="email" />
      </>,
    );
    const el = screen.getByText("Email");
    expect(el.tagName).toBe("LABEL");
    expect(el).toHaveAttribute("for", "email");
    expect(el.className).toContain("size-sm");
    expect(el.className).toContain("weight-medium");
    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("renders a decorative required marker and keeps the control semantics independent", () => {
    render(
      <>
        <Label htmlFor="username" size="lg" required disabled>
          Username
        </Label>
        <input id="username" />
      </>,
    );
    const el = screen.getByText("Username");
    expect(el.className).toContain("size-md");
    expect(el.className).toContain("disabled");
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("textbox", { name: "Username" })).not.toBeDisabled();
    expect(screen.getByRole("textbox", { name: "Username" })).not.toBeRequired();
    expect(el).not.toHaveAttribute("disabled");
    expect(el).not.toHaveAttribute("required");
  });

  it("respects theme defaults and explicit props without changing HTML attributes", () => {
    render(
      <ThemeProvider
        components={{ Label: { defaultProps: { size: "sm", required: true, weight: "semibold" } } }}
      >
        <Label>Themed</Label>
        <Label size="lg" required={false}>
          Override
        </Label>
      </ThemeProvider>,
    );
    const themed = screen.getByText("Themed");
    expect(themed.className).toContain("size-xs");
    expect(themed.className).toContain("weight-semibold");
    expect(themed.textContent).toContain("*");
    expect(screen.getByText("Override").className).toContain("size-md");
    expect(screen.getByText("Override").textContent).not.toContain("*");
  });

  it("shares responsive typography with preserved default size below the first breakpoint", () => {
    render(
      <Label
        size={{ md: "lg" }}
        weight={{ md: "bold" }}
        align={{ xs: "start", md: "end" }}
        family={{ md: "mono" }}
        transform={{ md: "uppercase" }}
        lineHeight="relaxed"
        letterSpacing="wide"
      >
        Responsive
      </Label>,
    );
    const el = screen.getByText("Responsive");
    expect(el.className).toContain("size-sm");
    expect(el.className).toContain("weight-medium");
    expect(el.style.getPropertyValue("--kx-typography-size-md")).toContain("1rem");
    expect(el.style.getPropertyValue("--kx-typography-weight-md")).toBe("700");
    expect(el.style.getPropertyValue("--kx-typography-align-md")).toBe("end");
    expect(el.style.getPropertyValue("--kx-typography-family-md")).toBe("var(--kx-font-mono)");
    expect(el.style.getPropertyValue("--kx-typography-transform-md")).toBe("uppercase");
    expect(el.className).toContain("lineHeight-relaxed");
    expect(el.className).toContain("letterSpacing-wide");
  });

  it("preserves native wrapping, event handling, ref, className and inline style", () => {
    const ref = createRef<HTMLLabelElement>();
    const onClick = vi.fn();
    render(
      <Label ref={ref} className="custom" style={{ color: "purple" }} onClick={onClick}>
        Subscribe <input type="checkbox" />
      </Label>,
    );
    const control = screen.getByRole("checkbox", { name: "Subscribe" });
    const el = screen.getByText("Subscribe");
    expect(ref.current).toBe(el);
    expect(control.parentElement).toBe(el);
    expect(el.className).toContain("custom");
    expect(el.style.color).toBe("purple");
    fireEvent.click(el);
    expect(onClick).toHaveBeenCalled();
    expect(control).toBeChecked();
  });

  it.each([
    ["required", true, true, false],
    ["required", false, false, false],
    ["optional", true, false, false],
    ["optional", false, false, true],
    ["none", true, false, false],
    ["none", false, false, false],
  ] as const)("supports indicator %s with required=%s", (indicator, required, star, optional) => {
    render(
      <>
        <Label htmlFor="field" required={required} indicator={indicator}>
          Field
        </Label>
        <input id="field" required={required} />
      </>,
    );
    expect(Boolean(screen.queryByText("*"))).toBe(star);
    expect(Boolean(screen.queryByText("(optional)"))).toBe(optional);
    const field = screen.getByRole("textbox", { name: optional ? "Field (optional)" : "Field" });
    if (required) expect(field).toBeRequired();
    else expect(field).not.toBeRequired();
    expect(screen.getByText("Field")).not.toHaveAttribute("indicator");
    expect(screen.getByText("Field")).not.toHaveAttribute("optionalText");
  });

  it("supports customizable optional text and theme defaults with explicit overrides", () => {
    render(
      <ThemeProvider
        components={{
          Label: { defaultProps: { indicator: "optional", optionalText: "(not required)" } },
        }}
      >
        <Label htmlFor="themed">Themed</Label>
        <input id="themed" />
        <Label required>Required</Label>
        <Label indicator="required" required>
          Star
        </Label>
        <Label optionalText="(custom)">Custom</Label>
        <Label indicator="none">Hidden</Label>
      </ThemeProvider>,
    );
    expect(screen.getByRole("textbox", { name: "Themed (not required)" })).toBeInTheDocument();
    expect(screen.getByText("Required").textContent).toBe("Required");
    expect(screen.getByText("Star").textContent).toContain("*");
    expect(screen.getByText("(custom)")).toBeInTheDocument();
    expect(screen.getByText("Hidden").textContent).toBe("Hidden");
  });

  it("uses scalar theme colors, including muted disabled defaults", () => {
    render(
      <>
        <Label disabled>Disabled</Label>
        <Label disabled color="primary">
          Custom color
        </Label>
      </>,
    );
    expect(screen.getByText("Disabled").className).toContain("color-muted");
    expect(screen.getByText("Custom color").className).toContain("color-primary");
  });
});
