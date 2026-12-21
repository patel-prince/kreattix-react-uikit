import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders children and handles click", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    const btn = screen.getByRole("button", { name: "Save" });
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
  });

  it("applies variant, color, size, radius and fullWidth classes", () => {
    render(
      <Button variant="outline" color="danger" size="lg" radius="full" fullWidth>
        Save
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toContain("outline-danger");
    expect(btn.className).toContain("lg");
    expect(btn.className).toContain("radius-full");
    expect(btn.className).toContain("fullWidth");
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
