import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Modal, type ModalProps } from "./Modal";

function Demo(props: Partial<ModalProps> = {}) {
  return (
    <Modal title="Settings" footer={<button type="button">OK</button>} {...props}>
      Content
    </Modal>
  );
}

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

  it("calls onClose and onOpenChange(false) with details when close button is clicked", () => {
    const onOpenChange = vi.fn();
    const onClose = vi.fn();
    render(<Demo defaultOpen onOpenChange={onOpenChange} onClose={onClose} />);
    fireEvent.click(screen.getByRole("button", { name: "Close modal" }));
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    const details = onOpenChange.mock.calls[0][1];
    expect(details).toBeDefined();
    expect(typeof details.cancel).toBe("function");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("keeps the modal open and skips onClose when the change is cancelled", () => {
    const onClose = vi.fn();
    const onOpenChange = vi.fn((_open, details) => details.cancel());
    render(<Demo defaultOpen onOpenChange={onOpenChange} onClose={onClose} />);
    fireEvent.click(screen.getByRole("button", { name: "Close modal" }));
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("applies size, radius, divided and custom classes to the popup", () => {
    render(
      <Modal open size="lg" radius="sm" centered={false} divided={false} className="custom-popup">
        Content
      </Modal>,
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog.className).toContain("size-lg");
    expect(dialog.className).toContain("radius-sm");
    expect(dialog.className).toContain("custom-popup");
    expect(dialog.className).not.toContain("divided");
    expect(dialog.className).not.toContain("centered");
  });

  it("forwards props to Header, Body and Footer", () => {
    render(
      <>
        <Modal.Header data-testid="header" className="custom-header">
          Head
        </Modal.Header>
        <Modal.Body data-testid="body">Body</Modal.Body>
        <Modal.Footer data-testid="footer">Footer</Modal.Footer>
      </>,
    );
    expect(screen.getByTestId("header").className).toContain("custom-header");
    expect(screen.getByTestId("body")).toHaveTextContent("Body");
    expect(screen.getByTestId("footer")).toHaveTextContent("Footer");
  });
});
