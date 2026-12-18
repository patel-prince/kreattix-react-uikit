import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tooltip } from "./Tooltip";

describe("Tooltip", () => {
  it("renders trigger and shows content when defaultOpen is true", () => {
    render(
      <Tooltip content="Helpful tip" defaultOpen>
        <button type="button">Hover me</button>
      </Tooltip>,
    );
    expect(screen.getByRole("button", { name: "Hover me" })).toBeInTheDocument();
    expect(screen.getByText("Helpful tip")).toBeInTheDocument();
  });

  it("does not render tooltip content when disabled", () => {
    render(
      <Tooltip content="Hidden tip" defaultOpen disabled>
        <button type="button">Hover me</button>
      </Tooltip>,
    );
    expect(screen.getByRole("button", { name: "Hover me" })).toBeInTheDocument();
    expect(screen.queryByText("Hidden tip")).toBeNull();
  });
});
