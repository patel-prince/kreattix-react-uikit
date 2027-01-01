import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Drawer } from "./Drawer";

describe("Drawer", () => {
  it("renders title, description, body, and footer when open", () => {
    render(
      <Drawer
        open
        title="Filters"
        description="Refine results"
        footer={<button type="button">Apply</button>}
      >
        Drawer body
      </Drawer>,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Filters")).toBeInTheDocument();
    expect(screen.getByText("Refine results")).toBeInTheDocument();
    expect(screen.getByText("Drawer body")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Apply" })).toBeInTheDocument();
  });

  it("calls onClose and onOpenChange(false) when close button is clicked", () => {
    const onOpenChange = vi.fn();
    const onClose = vi.fn();
    render(
      <Drawer defaultOpen title="Menu" onOpenChange={onOpenChange} onClose={onClose}>
        Content
      </Drawer>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Close drawer" }));
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
