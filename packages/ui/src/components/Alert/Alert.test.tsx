import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Alert } from "./Alert";

describe("Alert", () => {
  it("renders with role=alert and default subtle/info/md classes", () => {
    render(<Alert title="Heads up">Something happened.</Alert>);
    const el = screen.getByRole("alert");
    expect(el.className).toContain("variant-subtle");
    expect(el.className).toContain("color-info");
    expect(el.className).toContain("radius-md");
    expect(screen.getByText("Heads up")).toBeInTheDocument();
    expect(screen.getByText("Something happened.")).toBeInTheDocument();
  });

  it("hides icon when icon={false} and calls onClose when closable", () => {
    const onClose = vi.fn();
    const { container } = render(
      <Alert color="danger" icon={false} closable onClose={onClose}>
        Error occurred
      </Alert>,
    );
    expect(container.querySelector(".icon")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Close alert" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
