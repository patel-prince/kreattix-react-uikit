import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../Button";
import { Modal } from "../Modal";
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

  it("gives each provider its own themed portal host on body", () => {
    render(
      <>
        <ThemeProvider theme="light">
          <Modal defaultOpen title="Light modal">Light content</Modal>
        </ThemeProvider>
        <ThemeProvider theme="dark">
          <Modal defaultOpen title="Dark modal">Dark content</Modal>
        </ThemeProvider>
      </>,
    );

    expect(document.documentElement).not.toHaveAttribute("data-theme");

    const lightHost = screen.getByText("Light modal").closest("[data-kx-portal-host]");
    const darkHost = screen.getByText("Dark modal").closest("[data-kx-portal-host]");
    expect(lightHost?.parentElement).toBe(document.body);
    expect(darkHost?.parentElement).toBe(document.body);
    expect(lightHost).not.toBe(darkHost);
    expect(lightHost).toHaveAttribute("data-theme", "light");
    expect(darkHost).toHaveAttribute("data-theme", "dark");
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
    expect(btn.className).toContain("variant-outline");
    expect(btn.className).toContain("color-danger");
    expect(btn.className).toContain("lg");
    expect(btn.className).toContain("radius-full");
  });
});
