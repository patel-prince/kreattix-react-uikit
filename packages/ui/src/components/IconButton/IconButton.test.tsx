import { createRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { IconButton, type IconButtonLinkProps } from "./IconButton";
import { ThemeProvider } from "../ThemeProvider";
import { ButtonGroup } from "../ButtonGroup";

describe("IconButton", () => {
  it("renders with aria-label and handles click", () => {
    const onClick = vi.fn();
    render(<IconButton icon={<span>★</span>} aria-label="Favorite" onClick={onClick} />);

    const btn = screen.getByRole("button", { name: "Favorite" });
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("preserves state className callbacks and shared part styling", () => {
    const ref = createRef<HTMLButtonElement>();
    const { rerender } = render(
      <IconButton
        ref={ref}
        icon={<span>?</span>}
        aria-label="Favorite"
        className={({ disabled }) => (disabled ? "inactive" : "ready")}
        styles={{ root: { marginTop: 3 } }}
      />,
    );
    const button = screen.getByRole("button", { name: "Favorite" });
    expect(ref.current).toBe(button);
    expect(button).toHaveClass("ready");
    expect(button.className).toContain("iconButton");
    expect(button).toHaveStyle({ marginTop: "3px" });
    rerender(
      <IconButton
        ref={ref}
        icon={<span>?</span>}
        aria-label="Favorite"
        disabled
        className={({ disabled }) => (disabled ? "inactive" : "ready")}
      />,
    );
    expect(button).toHaveClass("inactive");
    expect(button).toBeDisabled();
  });

  it("renders native anchors with typed refs and events, blocking disabled navigation", () => {
    const ref = createRef<HTMLAnchorElement>();
    const onClick = vi.fn();
    const attrs: IconButtonLinkProps = {
      href: "/docs",
      ref,
      icon: <span>?</span>,
      "aria-label": "Docs",
      target: "_blank",
      ping: "/ping",
    };
    const { rerender } = render(
      <IconButton
        {...attrs}
        onClick={(event) => {
          event.preventDefault();
          onClick(event.currentTarget.href);
          expect("preventBaseUIHandler" in event).toBe(false);
        }}
      />,
    );
    const anchor = screen.getByRole("link", { name: "Docs" });
    expect(ref.current).toBe(anchor);
    expect(anchor).toHaveAttribute("ping", "/ping");
    expect(anchor).toHaveAttribute("rel", "noopener noreferrer");
    fireEvent.click(anchor);
    expect(onClick).toHaveBeenCalledWith(expect.stringContaining("/docs"));
    rerender(<IconButton {...attrs} disabled onClick={onClick} />);
    expect(anchor).not.toHaveAttribute("href");
    expect(anchor).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(anchor);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("preserves group and explicit IconButton defaults", () => {
    render(
      <ThemeProvider
        components={{ IconButton: { defaultProps: { size: "lg", color: "success" } } }}
      >
        <ButtonGroup variant="outline" color="inverse">
          <IconButton icon={<span>?</span>} aria-label="Inherited" />
          <IconButton icon={<span>?</span>} aria-label="Override" size="sm" color="danger" />
        </ButtonGroup>
      </ThemeProvider>,
    );
    const inherited = screen.getByRole("button", { name: "Inherited" });
    expect(inherited.className).toContain("variant-outline");
    expect(inherited.className).toContain("color-inverse");
    expect(inherited.className).toContain("lg");
    const override = screen.getByRole("button", { name: "Override" });
    expect(override.className).toContain("color-danger");
    expect(override.className).toContain("sm");
  });

  it("uses the shared aria-hidden spinner and preserves the accessible name", () => {
    render(
      <IconButton
        loading
        icon={<span>?</span>}
        aria-label="Favorite"
        classNames={{ spinner: "custom-spinner" }}
        styles={{ spinner: { width: 24, height: 20 } }}
      />,
    );
    const button = screen.getByRole("button", { name: "Favorite" });
    const spinner = button.querySelector(".custom-spinner");
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(spinner).toHaveStyle({ width: "24px", height: "20px" });
    expect(spinner?.querySelector("svg > circle")).not.toBeNull();
  });
  it("supports loading state", () => {
    render(<IconButton icon={<span>★</span>} aria-label="Favorite" loading />);
    const btn = screen.getByRole("button", { name: "Favorite" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
  });
});
