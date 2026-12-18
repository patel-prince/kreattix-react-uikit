import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("renders title, description, body, and footer when open", () => {
    render(
      <Modal open title="Delete Item" description="This cannot be undone" footer={<button type="button">OK</button>}>
        Are you sure?
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Delete Item")).toBeInTheDocument();
    expect(screen.getByText("This cannot be undone")).toBeInTheDocument();
    expect(screen.getByText("Are you sure?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "OK" })).toBeInTheDocument();
  });

  it("calls onClose and onOpenChange(false) when close button is clicked", () => {
    const onOpenChange = vi.fn();
    const onClose = vi.fn();
    render(
      <Modal defaultOpen title="Settings" onOpenChange={onOpenChange} onClose={onClose}>
        Content
      </Modal>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Close modal" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
