import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { IconButton } from "./IconButton";

describe("IconButton", () => {
  it("renders with aria-label and handles click", () => {
    const onClick = vi.fn();
    render(<IconButton icon={<span>★</span>} aria-label="Favorite" onClick={onClick} />);

    const btn = screen.getByRole("button", { name: "Favorite" });
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("supports loading state", () => {
    render(<IconButton icon={<span>★</span>} aria-label="Favorite" loading />);
    const btn = screen.getByRole("button", { name: "Favorite" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
  });
});
