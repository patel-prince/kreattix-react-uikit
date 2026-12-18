import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ToastProvider, useToast } from "./Toast";

function Demo() {
  const toast = useToast();
  return (
    <button
      type="button"
      onClick={() => toast.success({ title: "Saved", description: "Profile updated" })}
    >
      Notify
    </button>
  );
}

describe("Toast", () => {
  it("shows toast notification when triggered via useToast", () => {
    render(
      <ToastProvider>
        <Demo />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Notify" }));
    expect(screen.getByText("Saved")).toBeInTheDocument();
    expect(screen.getByText("Profile updated")).toBeInTheDocument();
  });
});
