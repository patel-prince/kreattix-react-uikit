import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "./Progress";

describe("Progress", () => {
  it("renders progressbar with value and label", () => {
    render(<Progress value={60} label="Uploading" showValue />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "60");
    expect(screen.getByText("Uploading")).toBeInTheDocument();
  });

  it("supports indeterminate state when value is null", () => {
    render(<Progress value={null} label="Loading" />);
    const bar = screen.getByRole("progressbar");
    expect(bar).not.toHaveAttribute("aria-valuenow");
  });
});
