import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Modal } from "../components/Modal";
import { Drawer } from "../components/Drawer";
import { Button } from "../components/Button";

describe.each([
  ["modal", Modal],
  ["drawer", Drawer],
] as const)("%s shared overlay", (kind, Overlay) => {
  it("provides accessible names and descriptions", () => {
    render(
      <Overlay open title="Overlay title" description="Helpful description">
        Content
      </Overlay>,
    );
    expect(screen.getByRole("dialog", { name: "Overlay title" })).toHaveAccessibleDescription(
      "Helpful description",
    );
  });

  it("supports an explicit accessible name without a visible title", () => {
    render(
      <Overlay open aria-label="Account preferences">
        Content
      </Overlay>,
    );
    expect(screen.getByRole("dialog", { name: "Account preferences" })).toBeInTheDocument();
  });

  it("keeps custom icon inside a real accessible close button", () => {
    render(
      <Overlay defaultOpen closeLabel="Dismiss" closeIcon={<svg data-testid="custom-icon" />}>
        Content
      </Overlay>,
    );
    const close = screen.getByRole("button", { name: "Dismiss" });
    expect(close).toContainElement(screen.getByTestId("custom-icon"));
    fireEvent.click(close);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("supports legacy closeIcon buttons", () => {
    render(
      <Overlay defaultOpen closeIcon={<Button>ESC</Button>}>
        Content
      </Overlay>,
    );
    const close = screen.getByRole("button", { name: "Close " + kind });
    expect(close).toHaveTextContent("ESC");
    fireEvent.click(close);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("supports explicit custom close buttons and compound close", () => {
    render(
      <Overlay
        defaultOpen
        closeButton={<button type="button">Done</button>}
        footer={<Overlay.Close render={<Button>Dismiss footer</Button>} />}
      >
        Content
      </Overlay>,
    );
    expect(screen.getByRole("button", { name: "Close " + kind })).toHaveTextContent("Done");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss footer" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("honors cancellation and does not call onClose", () => {
    const onClose = vi.fn();
    render(
      <Overlay defaultOpen onClose={onClose} onOpenChange={(_, details) => details.cancel()}>
        Content
      </Overlay>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Close " + kind }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("opens from an uncontrolled trigger and closes using an action", async () => {
    const onOpen = vi.fn();
    render(
      <Overlay trigger={<Button>Launch</Button>} onOpen={onOpen}>
        Content
      </Overlay>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Launch" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(onOpen).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Close " + kind }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("keeps content mounted without exposing the closed dialog", async () => {
    render(
      <Overlay defaultOpen keepMounted>
        Retained content
      </Overlay>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Close " + kind }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(screen.getByText("Retained content")).toBeInTheDocument();
  });
});
