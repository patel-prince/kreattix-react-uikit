import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Alert } from "./Alert";

describe("Alert", () => {
  it("renders the default subtle/info/md alert with title, description and action", () => {
    render(
      <Alert title="Heads up" action={<button type="button">Retry</button>}>
        Something happened.
      </Alert>,
    );
    const el = screen.getByRole("alert");
    expect(el.className).toContain("variant-subtle");
    expect(el.className).toContain("color-info");
    expect(el.className).toContain("radius-md");
    expect(screen.getByText("Heads up")).toBeInTheDocument();
    expect(screen.getByText("Something happened.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });

  it("applies explicit variant, color and radius classes", () => {
    render(
      <Alert variant="solid" color="danger" radius="lg">
        Error occurred
      </Alert>,
    );
    const el = screen.getByRole("alert");
    expect(el.className).toContain("variant-solid");
    expect(el.className).toContain("color-danger");
    expect(el.className).toContain("radius-lg");
  });

  it("renders a custom icon and hides the icon when icon={false}", () => {
    const { rerender } = render(<Alert icon={<span data-testid="icon" />}>Message</Alert>);
    expect(screen.getByTestId("icon")).toBeInTheDocument();

    rerender(<Alert icon={false}>Message</Alert>);
    expect(screen.queryByTestId("icon")).toBeNull();
  });

  it("shows the close button only when closable and passes the click event to onClose", () => {
    const onClose = vi.fn();
    const { rerender } = render(<Alert>Message</Alert>);
    expect(screen.queryByRole("button", { name: "Close alert" })).toBeNull();

    rerender(
      <Alert color="danger" closable onClose={onClose}>
        Error occurred
      </Alert>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Close alert" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose.mock.calls[0][0].type).toBe("click");
  });

  it("uses a custom closeLabel and does not hide itself without a parent update", () => {
    render(
      <Alert closable closeLabel="Dismiss">
        Message
      </Alert>,
    );
    const close = screen.getByRole("button", { name: "Dismiss" });
    fireEvent.click(close);
    expect(screen.getByText("Message")).toBeVisible();
  });

  it("forwards HTML props, role override and ref to the root element", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Alert ref={ref} id="save-alert" role="status" className="custom-alert">
        Saved
      </Alert>,
    );
    const el = screen.getByRole("status");
    expect(el).toHaveAttribute("id", "save-alert");
    expect(el.className).toContain("custom-alert");
    expect(ref.current).toBe(el);
  });
});
