import { createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders children and handles click", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveAttribute("data-kx-button");
    expect(btn).toHaveAttribute("type", "button");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disables button when disabled or loading", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    const disabledBtn = screen.getByRole("button", { name: "Save" });
    expect(disabledBtn).toBeDisabled();
    fireEvent.click(disabledBtn);
    expect(onClick).not.toHaveBeenCalled();

    rerender(<Button loading>Save</Button>);
    const loadingBtn = screen.getByRole("button", { name: "Save" });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute("aria-busy", "true");
    expect(loadingBtn).toHaveAttribute("data-loading", "true");
  });

  it("applies variant, color, size, radius and fullWidth classes", () => {
    render(
      <Button variant="outline" color="danger" size="lg" radius="full" fullWidth>
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toContain("variant-outline");
    expect(btn.className).toContain("color-danger");
    expect(btn.className).toContain("lg");
    expect(btn.className).toContain("radius-full");
    expect(btn.className).toContain("fullWidth");
  });

  it("supports every variant and the danger shortcut", () => {
    const { rerender } = render(<Button variant="soft">Soft</Button>);
    expect(screen.getByRole("button", { name: "Soft" }).className).toContain("variant-soft");
    rerender(<Button variant="dashed">Dashed</Button>);
    expect(screen.getByRole("button", { name: "Dashed" }).className).toContain("variant-dashed");
    rerender(<Button variant="link">Link</Button>);
    expect(screen.getByRole("button", { name: "Link" }).className).toContain("variant-link");
    rerender(
      <Button color="primary" danger>
        Delete
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Delete" }).className).toContain("color-danger");
  });

  it("applies round and circle shapes", () => {
    const { rerender } = render(<Button shape="round">Round</Button>);
    expect(screen.getByRole("button", { name: "Round" }).className).toContain("shape-round");
    rerender(
      <Button shape="circle" size="sm" aria-label="Add">
        +
      </Button>,
    );
    const circle = screen.getByRole("button", { name: "Add" });
    expect(circle.className).toContain("shape-circle");
    expect(circle.className).toContain("sm");
  });

  it("places the icon before or after the label", () => {
    const { rerender } = render(<Button icon={<span data-testid="icon" />}>Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    const iconWrapper = screen.getByTestId("icon").parentElement;
    expect(btn.firstElementChild).toBe(iconWrapper);

    rerender(
      <Button icon={<span data-testid="icon" />} iconPosition="end">
        Save
      </Button>,
    );
    expect(btn.lastElementChild).toBe(screen.getByTestId("icon").parentElement);
  });

  it("shows loading text and hides icons while loading", () => {
    const onClick = vi.fn();
    render(
      <Button
        loading
        loadingText="Saving"
        loadingIcon={<span data-testid="loader" />}
        icon={<span data-testid="icon" />}
        onClick={onClick}
      >
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Saving" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(screen.getByTestId("loader")).toBeInTheDocument();
    expect(screen.queryByTestId("icon")).toBeNull();
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports a loading object with delay, icon and text", () => {
    vi.useFakeTimers();
    render(
      <Button
        loading={{ delay: 200, text: "Saving", icon: <span data-testid="loader" /> }}
        loadingText="Old text"
        loadingIcon={<span data-testid="old-loader" />}
      >
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByTestId("loader")).toBeNull();

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByTestId("loader")).toBeInTheDocument();
    expect(screen.queryByTestId("old-loader")).toBeNull();
    expect(btn).toHaveTextContent("Saving");
  });

  it("renders a link when href is set and blocks it while disabled", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button href="/docs" target="_blank" onClick={onClick}>
        Docs
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/docs");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveAttribute("data-kx-button");
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button href="/docs" disabled onClick={onClick}>
        Docs
      </Button>,
    );
    const disabledLink = screen.getByRole("link", { name: "Docs" });
    expect(disabledLink).toHaveAttribute("aria-disabled", "true");
    expect(disabledLink).toHaveAttribute("tabindex", "-1");
    fireEvent.click(disabledLink);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("keeps an explicit rel on links", () => {
    render(
      <Button href="/docs" target="_blank" rel="nofollow">
        Docs
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("rel", "nofollow");
  });

  it("applies per-part classNames and styles", () => {
    const { rerender } = render(
      <Button
        icon={<span data-testid="icon" />}
        classNames={{ root: "part-root", icon: "part-icon" }}
        styles={{ root: { marginTop: 4 }, icon: { color: "red" } }}
      >
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveClass("part-root");
    expect(btn).toHaveStyle({ marginTop: "4px" });
    expect(screen.getByTestId("icon").parentElement).toHaveClass("part-icon");
    expect(screen.getByTestId("icon").parentElement).toHaveStyle({ color: "rgb(255, 0, 0)" });

    rerender(
      <Button
        loading
        loadingText="Saving"
        loadingIcon={<span data-testid="loader" />}
        classNames={{ spinner: "part-spinner", loadingIcon: "part-loader", loadingText: "part-text" }}
      >
        Save
      </Button>,
    );
    expect(screen.getByTestId("loader").parentElement).toHaveClass("part-loader");
    expect(screen.getByText("Saving")).toHaveClass("part-text");

    rerender(<Button loading classNames={{ spinner: "part-spinner" }}>Save</Button>);
    expect(document.querySelector(".part-spinner")).not.toBeNull();
  });

  it("chooses a readable solid foreground for light computed backgrounds", () => {
    let background = "rgb(250, 204, 21)";
    const computed = vi
      .spyOn(window, "getComputedStyle")
      .mockImplementation(() => ({ backgroundColor: background }) as CSSStyleDeclaration);

    const { container, rerender } = render(
      <Button variant="solid" color="warning">
        Warning
      </Button>,
    );
    const btn = container.querySelector("button") as HTMLButtonElement;
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("#000000");

    background = "rgb(79, 70, 229)";
    rerender(
      <Button variant="solid" color="primary">
        Primary
      </Button>,
    );
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("");

    background = "rgb(250, 204, 21)";
    rerender(
      <Button variant="solid" color="neutral">
        Neutral
      </Button>,
    );
    expect(btn.style.getPropertyValue("--kx-btn-on")).toBe("");
    computed.mockRestore();
  });

  it("forwards HTML props and ref to the button element", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} id="save-btn" type="submit" title="Save form">
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveAttribute("id", "save-btn");
    expect(btn).toHaveAttribute("type", "submit");
    expect(btn).toHaveAttribute("title", "Save form");
    expect(ref.current).toBe(btn);
  });
});
