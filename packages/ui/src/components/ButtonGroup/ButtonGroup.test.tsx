import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { ThemeProvider } from "../ThemeProvider";
import { ButtonGroup } from "./ButtonGroup";

describe("ButtonGroup", () => {
  it("renders the group role, data markers, and applies shared props to child Buttons", () => {
    render(
      <ButtonGroup variant="outline" color="danger" size="sm" shape="round">
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    );

    const group = screen.getByRole("group");
    expect(group).toHaveAttribute("data-kx-buttongroup");
    expect(group).toHaveAttribute("data-orientation", "horizontal");
    expect(group).toHaveAttribute("data-attached");
    const one = screen.getByRole("button", { name: "One" });
    const two = screen.getByRole("button", { name: "Two" });
    expect(one.className).toContain("variant-outline");
    expect(one.className).toContain("color-danger");
    expect(one.className).toContain("shape-round");
    expect(two.className).toContain("sm");
  });

  it("inherits inverse color independently of chosen variant for Button and IconButton", () => {
    render(
      <ThemeProvider theme="dark">
        <ButtonGroup variant="outline" color="inverse">
          <Button>One</Button>
          <IconButton icon={<span>*</span>} aria-label="More" />
        </ButtonGroup>
      </ThemeProvider>,
    );
    for (const button of screen.getAllByRole("button")) {
      expect(button.className).toContain("variant-outline");
      expect(button.className).toContain("color-inverse");
      expect(button.style.getPropertyValue("--kx-btn-inverse-accent")).toBe("#ffffff");
    }
  });

  it("supports vertical orientation and detached mode with a gap", () => {
    render(
      <ButtonGroup orientation="vertical" attached={false} gap="lg">
        <Button>Top</Button>
        <Button>Bottom</Button>
      </ButtonGroup>,
    );

    const group = screen.getByRole("group");
    expect(group.className).toContain("vertical");
    expect(group.className).toContain("gap-lg");
    expect(group).not.toHaveAttribute("data-attached");
  });

  it("does not add a wrapper element around the group", () => {
    const { container } = render(
      <div data-testid="wrap">
        <ButtonGroup variant="outline">
          <Button>One</Button>
        </ButtonGroup>
      </div>,
    );

    expect(screen.getByRole("group").parentElement).toBe(screen.getByTestId("wrap"));
    expect(container.querySelector("[data-theme]")).toBeNull();
  });

  it("supports block as a shortcut for fullWidth", () => {
    render(
      <ButtonGroup block>
        <Button>One</Button>
      </ButtonGroup>,
    );

    expect(screen.getByRole("group").className).toContain("fullWidth");
  });

  it("disables every child Button and IconButton", () => {
    render(
      <ButtonGroup disabled>
        <Button>One</Button>
        <IconButton icon={<span>*</span>} aria-label="More" />
      </ButtonGroup>,
    );

    expect(screen.getByRole("button", { name: "One" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "More" })).toBeDisabled();
  });

  it("forwards ref, classNames and styles to the root", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ButtonGroup
        ref={ref}
        classNames={{ root: "custom-root" }}
        styles={{ root: { opacity: 0.9 } }}
      >
        <Button>One</Button>
      </ButtonGroup>,
    );

    const group = screen.getByRole("group");
    expect(ref.current).toBe(group);
    expect(group.className).toContain("custom-root");
    expect(group.style.opacity).toBe("0.9");
  });

  it("reads ButtonGroup defaultProps from ThemeProvider", () => {
    render(
      <ThemeProvider
        components={{
          ButtonGroup: { defaultProps: { orientation: "vertical", attached: false, gap: "md" } },
        }}
      >
        <ButtonGroup>
          <Button>One</Button>
        </ButtonGroup>
      </ThemeProvider>,
    );

    const group = screen.getByRole("group");
    expect(group.className).toContain("vertical");
    expect(group.className).toContain("gap-md");
  });

  it("renders Split with the main action and trigger separated by a gap", () => {
    render(
      <ButtonGroup.Split variant="solid" trigger={<Button>More</Button>}>
        <Button>Save</Button>
      </ButtonGroup.Split>,
    );

    const group = screen.getByRole("group");
    expect(group).not.toHaveAttribute("data-attached");
    expect(group.className).toContain("split");
    expect(group.querySelector("[data-kx-buttongroup-divider]")).toBeNull();
    expect(group.children).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "More" })).toBeInTheDocument();
  });
});
