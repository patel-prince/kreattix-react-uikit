import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../Button";
import { ThemeProvider } from "./ThemeProvider";

describe("ThemeProvider", () => {
  it("applies data-theme and custom CSS variables", () => {
    render(
      <ThemeProvider
        theme="dark"
        colors={{ primary: "var(--kx-purple-500)" }}
        radius={{ md: "12px" }}
      >
        <span>Content</span>
      </ThemeProvider>,
    );

    const wrapper = screen.getByText("Content").parentElement!;
    expect(wrapper).toHaveAttribute("data-theme", "dark");
    expect(wrapper.style.getPropertyValue("--kx-primary")).toBe("var(--kx-purple-500)");
    expect(wrapper.style.getPropertyValue("--kx-radius-md")).toBe("12px");
  });

  it("passes defaultProps to Button via context", () => {
    render(
      <ThemeProvider
        components={{
          Button: {
            defaultProps: { variant: "outline", color: "danger", size: "lg", radius: "full" },
          },
        }}
      >
        <Button>Themed</Button>
      </ThemeProvider>,
    );

    const btn = screen.getByRole("button", { name: "Themed" });
    expect(btn.className).toContain("outline-danger");
    expect(btn.className).toContain("lg");
    expect(btn.className).toContain("radius-full");
  });
});
