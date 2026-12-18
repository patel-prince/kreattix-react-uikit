import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders children with default soft/primary/md/full classes", () => {
    render(<Badge>New</Badge>);
    const el = screen.getByText("New");
    expect(el.className).toContain("variant-soft");
    expect(el.className).toContain("color-primary");
    expect(el.className).toContain("size-md");
    expect(el.className).toContain("radius-full");
  });

  it("renders dot when dot prop is true", () => {
    const { container } = render(<Badge dot color="success">Active</Badge>);
    expect(container.querySelector("[aria-hidden='true']")).toBeInTheDocument();
    expect(screen.getByText("Active").className).toContain("color-success");
  });
});
