import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Select } from "./Select";
import { ThemeProvider } from "../ThemeProvider";

const OPTIONS = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
];

describe("Select", () => {
  it("renders trigger with placeholder and default outline/md classes", () => {
    render(<Select options={OPTIONS} aria-label="Framework" />);
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toBeInTheDocument();
    expect(trigger.className).toContain("variant-outline");
    expect(trigger.className).toContain("size-md");
    expect(trigger.textContent).toContain("Select...");
  });

  it("supports error, fullWidth, and defaultValue", () => {
    render(
      <Select
        options={OPTIONS}
        defaultValue="react"
        variant="filled"
        size="lg"
        error
        fullWidth
        aria-label="Framework"
      />,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger.className).toContain("variant-filled");
    expect(trigger.className).toContain("size-lg");
    expect(trigger.className).toContain("fullWidth");
    expect(trigger.textContent).toContain("React");
  });

  it("respects ThemeProvider Select defaultProps", () => {
    render(
      <ThemeProvider components={{ Select: { defaultProps: { variant: "ghost", size: "sm" } } }}>
        <Select options={OPTIONS} aria-label="Framework" />
      </ThemeProvider>,
    );
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger.className).toContain("variant-ghost");
    expect(trigger.className).toContain("size-sm");
  });
});
