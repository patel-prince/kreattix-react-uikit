import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Menu } from "./Menu";

describe("Menu", () => {
  it("renders items when defaultOpen is true and calls onClick", () => {
    const onEdit = vi.fn();
    render(
      <Menu defaultOpen>
        <Menu.Trigger>
          <button type="button">Actions</button>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item onClick={onEdit}>Edit</Menu.Item>
          <Menu.Item danger>Delete</Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });
});
