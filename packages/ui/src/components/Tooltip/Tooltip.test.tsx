import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../ThemeProvider";
import { Tooltip } from "./Tooltip";
import { needsDarkForeground, relativeLuminance } from "../../utils/color";

describe("Tooltip", () => {
  it("handles achromatic OKLCH and missing hue for auto contrast", () => {
    expect(relativeLuminance("oklch(0.8 0 none)")).toBeCloseTo(0.512, 3);
    expect(needsDarkForeground(relativeLuminance("oklch(0.8 0.0000398389 none)")!)).toBe(true);
    expect(needsDarkForeground(relativeLuminance("oklch(0.34 1.6e-5 none)")!)).toBe(false);
  });
  it("renders trigger and shows content when defaultOpen is true", () => {
    render(
      <Tooltip content="Helpful tip" defaultOpen>
        <button type="button">Hover me</button>
      </Tooltip>,
    );
    expect(screen.getByRole("button", { name: "Hover me" })).toBeInTheDocument();
    expect(screen.getByRole("tooltip")).toHaveTextContent("Helpful tip");
    expect(screen.getByRole("button", { name: "Hover me" })).toHaveAccessibleDescription(
      "Helpful tip",
    );
  });
  it("does not render tooltip content when disabled", () => {
    render(
      <Tooltip content="Hidden tip" defaultOpen disabled>
        <button type="button">Hover me</button>
      </Tooltip>,
    );
    expect(screen.getByRole("button", { name: "Hover me" })).toBeInTheDocument();
    expect(screen.queryByText("Hidden tip")).toBeNull();
  });
  it("uses inverse background and text in both modes", () => {
    const { rerender } = render(
      <ThemeProvider theme="light">
        <Tooltip content="Inverse tip" defaultOpen>
          <button>Trigger</button>
        </Tooltip>
      </ThemeProvider>,
    );
    const tip = () => screen.getByText("Inverse tip");
    expect(tip()).toHaveAttribute("data-color", "inverse");
    expect(tip().style.getPropertyValue("--kx-tooltip-accent")).toBe("#000000");
    expect(tip().style.getPropertyValue("--kx-tooltip-on")).toBe("#ffffff");
    rerender(
      <ThemeProvider theme="dark">
        <Tooltip content="Inverse tip" defaultOpen>
          <button>Trigger</button>
        </Tooltip>
      </ThemeProvider>,
    );
    expect(tip().style.getPropertyValue("--kx-tooltip-accent")).toBe("#ffffff");
    expect(tip().style.getPropertyValue("--kx-tooltip-on")).toBe("#000000");
  });
  it("supports semantic and palette accents plus explicit text color", () => {
    const { rerender } = render(
      <Tooltip content="Color tip" defaultOpen color="success" variant="outline" textColor="dark">
        <button>Trigger</button>
      </Tooltip>,
    );
    const tip = () => screen.getByText("Color tip");
    expect(tip()).toHaveAttribute("data-variant", "outline");
    expect(tip().style.getPropertyValue("--kx-tooltip-accent")).toBe("var(--kx-success)");
    rerender(
      <Tooltip
        content="Color tip"
        defaultOpen
        color="rose"
        size="lg"
        radius="full"
        arrow={false}
        maxWidth={180}
      >
        <button>Trigger</button>
      </Tooltip>,
    );
    expect(tip().style.getPropertyValue("--kx-tooltip-accent")).toBe("var(--kx-rose-500)");
    expect(tip().style.getPropertyValue("--kx-tooltip-on")).toBe("#ffffff");
    expect(tip().style.getPropertyValue("--kx-tooltip-max")).toBe("180px");
    expect(tip().querySelector("svg")).toBeNull();
  });
  it("does not interfere with the trigger's click when disabled or empty", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Tooltip content="" defaultOpen>
        <button onClick={onClick}>Trigger</button>
      </Tooltip>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Trigger" }));
    rerender(
      <Tooltip content="Hidden" disabled>
        <button onClick={onClick}>Trigger</button>
      </Tooltip>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Trigger" }));
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(screen.queryByText("Hidden")).not.toBeInTheDocument();
  });
  it("keeps explicit dark and light colors fixed in dark mode", () => {
    render(
      <ThemeProvider theme="dark">
        <Tooltip content="Dark tip" color="dark" defaultOpen>
          <button>Dark trigger</button>
        </Tooltip>
        <Tooltip content="Light tip" color="light" defaultOpen>
          <button>Light trigger</button>
        </Tooltip>
      </ThemeProvider>,
    );
    expect(screen.getByText("Dark tip").style.getPropertyValue("--kx-tooltip-accent")).toBe(
      "#000000",
    );
    expect(screen.getByText("Light tip").style.getPropertyValue("--kx-tooltip-accent")).toBe(
      "#ffffff",
    );
  });
});
