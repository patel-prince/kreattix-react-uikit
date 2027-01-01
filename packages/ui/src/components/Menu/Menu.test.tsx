import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Menu } from "./Menu";

describe("Menu", () => {
  it("renders default-open items, supports action callbacks and ignores disabled selection", () => {
    const onEdit = vi.fn(),
      onLocked = vi.fn();
    render(
      <Menu defaultOpen>
        <Menu.Trigger>
          <button type="button">Actions</button>
        </Menu.Trigger>
        <Menu.Content aria-label="Actions">
          <Menu.Item onClick={onEdit}>Edit</Menu.Item>
          <Menu.Item disabled onClick={onLocked}>
            Locked
          </Menu.Item>
          <Menu.Item danger>Delete</Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    expect(screen.getByRole("menu", { name: "Actions" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("menuitem", { name: "Locked" }));
    expect(onLocked).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("supports native checkbox and radio item roles and independent selection", () => {
    const onCheck = vi.fn(),
      onRadio = vi.fn();
    render(
      <Menu defaultOpen>
        <Menu.Trigger>
          <button>Settings</button>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.CheckboxItem defaultChecked onCheckedChange={onCheck}>
            Grid
          </Menu.CheckboxItem>
          <Menu.RadioGroup defaultValue="a" aria-label="Size" onValueChange={onRadio}>
            <Menu.RadioItem value="a">Small</Menu.RadioItem>
            <Menu.RadioItem value="b">Large</Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu>,
    );
    const check = screen.getByRole("menuitemcheckbox", { name: "Grid" });
    expect(check).toHaveAttribute("aria-checked", "true");
    fireEvent.click(check);
    expect(onCheck).toHaveBeenCalledWith(false, expect.anything());
    expect(check).toHaveAttribute("aria-checked", "false");
    const a = screen.getByRole("menuitemradio", { name: "Small" });
    const b = screen.getByRole("menuitemradio", { name: "Large" });
    expect(a).toHaveAttribute("aria-checked", "true");
    fireEvent.click(b);
    expect(onRadio).toHaveBeenCalledWith("b", expect.anything());
    expect(a).toHaveAttribute("aria-checked", "false");
    expect(b).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("keeps controlled values controlled and shortcut hints out of accessible names", () => {
    const changed = vi.fn();
    render(
      <Menu defaultOpen>
        <Menu.Trigger>
          <button>Options</button>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.CheckboxItem checked={false} onCheckedChange={changed}>
            Grid
          </Menu.CheckboxItem>
          <Menu.Item shortcut="Ctrl+S" closeOnClick={false}>
            Save
          </Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    const check = screen.getByRole("menuitemcheckbox", { name: "Grid" });
    fireEvent.click(check);
    expect(changed).toHaveBeenCalledWith(true, expect.anything());
    expect(check).toHaveAttribute("aria-checked", "false");
    expect(screen.getByRole("menuitem", { name: "Save" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("menuitem", { name: "Save" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("uses native link semantics and forwards sizing and styles", () => {
    render(
      <Menu defaultOpen dir="rtl">
        <Menu.Trigger>
          <button>Navigate</button>
        </Menu.Trigger>
        <Menu.Content size="lg" minWidth={210} maxHeight={160} className="custom-popup">
          <Menu.LinkItem href="/tooltip">Tooltip</Menu.LinkItem>
        </Menu.Content>
      </Menu>,
    );
    const menu = screen.getByRole("menu");
    expect(menu).toHaveAttribute("data-size", "lg");
    expect(menu).toHaveClass("custom-popup");
    expect(menu).toHaveStyle("--kx-menu-min: 210px");
    expect(screen.getByRole("menuitem", { name: "Tooltip" })).toHaveAttribute("href", "/tooltip");
  });
  it("maps semantic color to every item; explicit color takes precedence over legacy danger", () => {
    render(
      <Menu defaultOpen>
        <Menu.Trigger>
          <button>Colors</button>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Neutral</Menu.Item>
          <Menu.Item danger>Legacy danger</Menu.Item>
          <Menu.Item danger color="success">
            Approve
          </Menu.Item>
          <Menu.LinkItem href="/tooltip" color="info">
            Link
          </Menu.LinkItem>
          <Menu.CheckboxItem color="warning">Toggle</Menu.CheckboxItem>
          <Menu.RadioGroup defaultValue="a">
            <Menu.RadioItem value="a" color="primary">
              Choice
            </Menu.RadioItem>
          </Menu.RadioGroup>
          <Menu.Sub>
            <Menu.SubTrigger color="success">Submenu</Menu.SubTrigger>
            <Menu.Content>
              <Menu.Item>Child</Menu.Item>
            </Menu.Content>
          </Menu.Sub>
        </Menu.Content>
      </Menu>,
    );
    expect(screen.getByRole("menuitem", { name: "Neutral" })).toHaveAttribute(
      "data-color",
      "neutral",
    );
    expect(screen.getByRole("menuitem", { name: "Legacy danger" })).toHaveAttribute(
      "data-color",
      "danger",
    );
    expect(screen.getByRole("menuitem", { name: "Approve" })).toHaveAttribute(
      "data-color",
      "success",
    );
    expect(screen.getByRole("menuitem", { name: "Link" })).toHaveAttribute("data-color", "info");
    expect(screen.getByRole("menuitemcheckbox", { name: "Toggle" })).toHaveAttribute(
      "data-color",
      "warning",
    );
    expect(screen.getByRole("menuitemradio", { name: "Choice" })).toHaveAttribute(
      "data-color",
      "primary",
    );
    expect(screen.getByRole("menuitem", { name: "Submenu" })).toHaveAttribute(
      "data-color",
      "success",
    );
  });
  it("preserves the neutral default and exposes the selected panel background and variant", () => {
    const { rerender } = render(
      <Menu defaultOpen>
        <Menu.Trigger>
          <button>Panel</button>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Action</Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    const menu = screen.getByRole("menu");
    expect(menu).toHaveAttribute("data-bg", "neutral");
    expect(menu).toHaveAttribute("data-variant", "solid");
    rerender(
      <Menu defaultOpen>
        <Menu.Trigger>
          <button>Panel</button>
        </Menu.Trigger>
        <Menu.Content variant="subtle" bg="success">
          <Menu.Item>Action</Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    expect(screen.getByRole("menu")).toHaveAttribute("data-variant", "subtle");
    expect(screen.getByRole("menu")).toHaveAttribute("data-bg", "success");
    expect(screen.getByRole("menu").style.getPropertyValue("--kx-menu-panel-accent")).toBe(
      "var(--kx-success)",
    );
  });
});
