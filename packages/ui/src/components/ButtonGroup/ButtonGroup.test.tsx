import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../Button";
import { ButtonGroup } from "./ButtonGroup";

describe("ButtonGroup", () => {
  it("renders group role and applies shared props to child Buttons", () => {
    render(
      <ButtonGroup variant="outline" color="danger" size="sm">
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    );

    expect(screen.getByRole("group")).toBeInTheDocument();
    const one = screen.getByRole("button", { name: "One" });
    const two = screen.getByRole("button", { name: "Two" });
    expect(one.className).toContain("variant-outline");
    expect(one.className).toContain("color-danger");
    expect(two.className).toContain("sm");
  });

  it("supports vertical orientation and detached mode", () => {
    render(
      <ButtonGroup orientation="vertical" attached={false}>
        <Button>Top</Button>
        <Button>Bottom</Button>
      </ButtonGroup>,
    );

    const group = screen.getByRole("group");
    expect(group.className).toContain("vertical");
    expect(group.className).toContain("detached");
  });
});
