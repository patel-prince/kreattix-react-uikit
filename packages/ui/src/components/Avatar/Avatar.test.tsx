import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders initials from name when no src is provided", () => {
    render(<Avatar name="John Doe" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("renders image when src is provided", () => {
    render(<Avatar src="https://example.com/avatar.jpg" alt="Jane" />);
    const img = screen.getByRole("img", { name: "Jane" });
    expect(img).toHaveAttribute("src", "https://example.com/avatar.jpg");
  });

  it("renders Avatar.Group with max overflow indicator", () => {
    render(
      <Avatar.Group max={2}>
        <Avatar name="Alice" />
        <Avatar name="Bob" />
        <Avatar name="Charlie" />
      </Avatar.Group>,
    );
    expect(screen.getByText("+1")).toBeInTheDocument();
  });
});
