import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Accordion, type AccordionProps } from "./Accordion";

function Demo(props: Partial<AccordionProps> = {}) {
  return (
    <Accordion defaultValue={["a"]} {...props}>
      <Accordion.Item value="a">
        <Accordion.Trigger>Section A</Accordion.Trigger>
        <Accordion.Panel>Content A</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="b">
        <Accordion.Trigger>Section B</Accordion.Trigger>
        <Accordion.Panel>Content B</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="c" disabled>
        <Accordion.Trigger>Section C</Accordion.Trigger>
        <Accordion.Panel>Content C</Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}

describe("Accordion", () => {
  it("expands and collapses items on trigger click", () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    expect(screen.getByText("Content A")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Section B" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["b"], expect.anything());
    expect(screen.getByText("Content B")).toBeVisible();
    expect(screen.queryByText("Content A")).toBeNull();
  });

  it("sends event details so the change can be cancelled", () => {
    const onValueChange = vi.fn((_value, details) => details.cancel());
    render(<Demo onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Section B" }));
    expect(typeof onValueChange.mock.calls[0][1].cancel).toBe("function");
    expect(screen.queryByText("Content B")).toBeNull();
    expect(screen.getByText("Content A")).toBeVisible();
  });

  it("supports multiple open items", () => {
    const onValueChange = vi.fn();
    render(<Demo multiple onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Section B" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"], expect.anything());
    expect(screen.getByText("Content A")).toBeVisible();
    expect(screen.getByText("Content B")).toBeVisible();
  });

  it("works as a controlled component", () => {
    const onValueChange = vi.fn();
    render(<Demo value={["b"]} onValueChange={onValueChange} />);
    expect(screen.getByText("Content B")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Section A" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["a"], expect.anything());
    expect(screen.getByText("Content B")).toBeVisible();
    expect(screen.queryByText("Content A")).toBeNull();
  });

  it("does not open any item when the root is disabled", () => {
    render(<Demo disabled defaultValue={[]} />);
    const trigger = screen.getByRole("button", { name: "Section A" });
    expect(trigger).toHaveAttribute("data-disabled");
    fireEvent.click(trigger);
    expect(screen.queryByText("Content A")).toBeNull();
  });

  it("does not open a disabled item", () => {
    render(<Demo />);
    const trigger = screen.getByRole("button", { name: "Section C" });
    expect(trigger).toHaveAttribute("data-disabled");
    fireEvent.click(trigger);
    expect(screen.queryByText("Content C")).toBeNull();
  });

  it("applies filled and color classes", () => {
    const { container, unmount } = render(<Demo />);
    const filledRoot = container.firstElementChild as HTMLElement;
    expect(filledRoot.className).toContain("filled");
    expect(filledRoot.className).not.toContain("color-");
    unmount();

    const { container: plain } = render(<Demo filled={false} color="success" />);
    const plainRoot = plain.firstElementChild as HTMLElement;
    expect(plainRoot.className).not.toContain("filled");
    expect(plainRoot.className).toContain("color-success");
  });

  it("moves focus between enabled triggers and wraps", () => {
    const { rerender } = render(<Demo />);
    const a = screen.getByRole("button", { name: "Section A" });
    const b = screen.getByRole("button", { name: "Section B" });
    const c = screen.getByRole("button", { name: "Section C" });

    a.focus();
    fireEvent.keyDown(a, { key: "ArrowDown" });
    expect(b).toHaveFocus();
    fireEvent.keyDown(b, { key: "ArrowDown" });
    expect(a).toHaveFocus();
    fireEvent.keyDown(a, { key: "ArrowUp" });
    expect(b).toHaveFocus();
    fireEvent.keyDown(b, { key: "Home" });
    expect(a).toHaveFocus();
    fireEvent.keyDown(a, { key: "End" });
    expect(b).toHaveFocus();
    expect(c).not.toHaveFocus();

    rerender(<Demo orientation="horizontal" />);
    a.focus();
    fireEvent.keyDown(a, { key: "ArrowRight" });
    expect(b).toHaveFocus();
    fireEvent.keyDown(b, { key: "ArrowLeft" });
    expect(a).toHaveFocus();
  });

  it("leaves Enter and Space keydown for the native button", () => {
    render(<Demo />);
    const trigger = screen.getByRole("button", { name: "Section B" });
    // Browsers make the click from Enter and Space; the browser test covers the toggle.
    expect(fireEvent.keyDown(trigger, { key: "Enter" })).toBe(true);
    expect(fireEvent.keyDown(trigger, { key: " " })).toBe(true);
  });

  it("renders a custom icon and keeps closed panel content when keepMounted is set", () => {
    render(
      <Accordion>
        <Accordion.Item value="a">
          <Accordion.Trigger icon={<svg data-testid="custom-icon" />}>Section A</Accordion.Trigger>
          <Accordion.Panel keepMounted>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Section A" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.getByText("Content A")).toBeInTheDocument();
  });

  it("puts the icon at the start and can hide it", () => {
    const { rerender } = render(
      <Accordion>
        <Accordion.Item value="a">
          <Accordion.Trigger iconPosition="start">Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole("button", { name: "Section A" });
    expect(trigger.firstElementChild).toHaveAttribute("data-kx-accordion-icon");

    rerender(
      <Accordion iconPosition="start">
        <Accordion.Item value="a">
          <Accordion.Trigger hideIcon>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    expect(document.querySelector("[data-kx-accordion-icon]")).toBeNull();
  });

  it("renders extra content outside the trigger button", () => {
    const onValueChange = vi.fn();
    render(
      <Accordion onValueChange={onValueChange}>
        <Accordion.Item value="a">
          <Accordion.Trigger extra={<span data-testid="extra">New</span>}>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    const extra = screen.getByTestId("extra");
    expect(extra.closest("button")).toBeNull();
    fireEvent.click(extra, { detail: 1 });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.queryByText("Content A")).toBeNull();
  });

  it("uses the header as the click area when clickArea is header", () => {
    const onValueChange = vi.fn();
    render(
      <Accordion clickArea="header" onValueChange={onValueChange}>
        <Accordion.Item value="a">
          <Accordion.Trigger extra={<span data-testid="extra">New</span>}>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    fireEvent.click(screen.getByTestId("extra"), { detail: 1 });
    expect(onValueChange).toHaveBeenLastCalledWith(["a"], expect.anything());
    expect(screen.getByText("Content A")).toBeVisible();
  });

  it("toggles only from the icon when clickArea is icon", () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Accordion clickArea="icon" onValueChange={onValueChange}>
        <Accordion.Item value="a">
          <Accordion.Trigger>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole("button", { name: "Section A" });
    fireEvent.click(trigger, { detail: 1 });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.queryByText("Content A")).toBeNull();

    const icon = container.querySelector("[data-kx-accordion-icon]") as HTMLElement;
    fireEvent.click(icon, { detail: 1 });
    expect(onValueChange).toHaveBeenLastCalledWith(["a"], expect.anything());
    expect(screen.getByText("Content A")).toBeVisible();
  });

  it("blocks pointer clicks but keeps keyboard activation when clickArea is none", () => {
    const onValueChange = vi.fn();
    render(
      <Accordion clickArea="none" onValueChange={onValueChange}>
        <Accordion.Item value="a">
          <Accordion.Trigger>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole("button", { name: "Section A" });
    fireEvent.click(trigger, { detail: 1 });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.queryByText("Content A")).toBeNull();

    // Keyboards send a click with detail 0.
    fireEvent.click(trigger);
    expect(onValueChange).toHaveBeenLastCalledWith(["a"], expect.anything());
    expect(screen.getByText("Content A")).toBeVisible();
  });

  it("keeps extra buttons clickable when clickArea is icon or none", () => {
    const onValueChange = vi.fn();
    const onAction = vi.fn();
    const { rerender } = render(
      <Accordion clickArea="icon" onValueChange={onValueChange}>
        <Accordion.Item value="a">
          <Accordion.Trigger
            extra={
              <button type="button" onClick={onAction}>
                Action
              </button>
            }
          >
            Section A
          </Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Action" }), { detail: 1 });
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onValueChange).not.toHaveBeenCalled();

    rerender(
      <Accordion clickArea="none" onValueChange={onValueChange}>
        <Accordion.Item value="a">
          <Accordion.Trigger
            extra={
              <button type="button" onClick={onAction}>
                Action
              </button>
            }
          >
            Section A
          </Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Action" }), { detail: 1 });
    expect(onAction).toHaveBeenCalledTimes(2);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("lets a trigger override the root click area and icon position", () => {
    const onValueChange = vi.fn();
    render(
      <Accordion clickArea="icon" iconPosition="start" onValueChange={onValueChange}>
        <Accordion.Item value="a">
          <Accordion.Trigger clickArea="trigger" iconPosition="end">
            Section A
          </Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole("button", { name: "Section A" });
    expect(trigger.firstElementChild).not.toHaveAttribute("data-kx-accordion-icon");
    fireEvent.click(trigger, { detail: 1 });
    expect(onValueChange).toHaveBeenLastCalledWith(["a"], expect.anything());
  });

  it("sets dir on the root and flips horizontal arrow keys in RTL", () => {
    const { container } = render(<Demo orientation="horizontal" dir="rtl" defaultValue={[]} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute("dir", "rtl");
    const a = screen.getByRole("button", { name: "Section A" });
    const b = screen.getByRole("button", { name: "Section B" });
    a.focus();
    fireEvent.keyDown(a, { key: "ArrowLeft" });
    expect(b).toHaveFocus();
    fireEvent.keyDown(b, { key: "ArrowRight" });
    expect(a).toHaveFocus();
  });

  it("keeps arrow-key focus inside a nested accordion without moving the outer one", () => {
    render(
      <Accordion defaultValue={["outer-1"]}>
        <Accordion.Item value="outer-1">
          <Accordion.Trigger>Outer 1</Accordion.Trigger>
          <Accordion.Panel>
            <Accordion defaultValue={[]}>
              <Accordion.Item value="inner-1">
                <Accordion.Trigger>Inner 1</Accordion.Trigger>
                <Accordion.Panel>Inner content 1</Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="inner-2">
                <Accordion.Trigger>Inner 2</Accordion.Trigger>
                <Accordion.Panel>Inner content 2</Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="outer-2">
          <Accordion.Trigger>Outer 2</Accordion.Trigger>
          <Accordion.Panel>Outer content 2</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );

    const outer1 = screen.getByRole("button", { name: "Outer 1" });
    const outer2 = screen.getByRole("button", { name: "Outer 2" });
    const inner1 = screen.getByRole("button", { name: "Inner 1" });
    const inner2 = screen.getByRole("button", { name: "Inner 2" });

    inner1.focus();
    fireEvent.keyDown(inner1, { key: "ArrowDown" });
    expect(inner2).toHaveFocus();
    fireEvent.keyDown(inner2, { key: "ArrowDown" });
    expect(inner1).toHaveFocus();

    outer1.focus();
    fireEvent.keyDown(outer1, { key: "ArrowDown" });
    expect(outer2).toHaveFocus();
  });

  it("passes open and disabled state to an icon function and updates it", () => {
    render(
      <Accordion defaultValue={["a"]}>
        <Accordion.Item value="a">
          <Accordion.Trigger
            icon={({ open, disabled }) => (
              <span data-testid="icon-state">{`${open}-${disabled}`}</span>
            )}
          >
            Section A
          </Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b" disabled>
          <Accordion.Trigger
            icon={({ open, disabled }) => (
              <span data-testid="disabled-icon">{`${open}-${disabled}`}</span>
            )}
          >
            Section B
          </Accordion.Trigger>
          <Accordion.Panel>Content B</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    expect(screen.getByTestId("icon-state")).toHaveTextContent("true-false");
    expect(screen.getByTestId("disabled-icon")).toHaveTextContent("false-true");

    fireEvent.click(screen.getByRole("button", { name: "Section A" }));
    expect(screen.getByTestId("icon-state")).toHaveTextContent("false-false");
  });

  it("keeps closed content mounted after the first open when destroyOnHidden is false", () => {
    render(
      <Accordion defaultValue={[]} destroyOnHidden={false}>
        <Accordion.Item value="a">
          <Accordion.Trigger>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    expect(screen.queryByText("Content A")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Section A" }));
    expect(screen.getByText("Content A")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Section A" }));
    expect(screen.getByText("Content A")).toBeInTheDocument();
  });

  it("renders closed content early with forceRender and lets a panel override the root", () => {
    render(
      <Accordion defaultValue={[]} forceRender>
        <Accordion.Item value="a">
          <Accordion.Trigger>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Trigger>Section B</Accordion.Trigger>
          <Accordion.Panel forceRender={false}>Content B</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    expect(screen.getByText("Content A")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Section A" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.queryByText("Content B")).toBeNull();
  });

  it("applies part classNames and styles from the root and each part", () => {
    render(
      <Accordion
        defaultValue={["a"]}
        classNames={{
          root: "a-root",
          item: "a-item",
          header: "a-header",
          trigger: "a-trigger",
          content: "a-content",
          icon: "a-icon",
          extra: "a-extra",
          panel: "a-panel",
          panelContent: "a-panel-content",
        }}
        styles={{
          root: { marginTop: 2 },
          trigger: { paddingLeft: 3 },
          icon: { color: "rgb(1, 2, 3)" },
        }}
      >
        <Accordion.Item
          value="a"
          classNames={{ item: "b-item" }}
          styles={{ item: { marginBottom: 4 } }}
        >
          <Accordion.Trigger
            extra="New"
            classNames={{ trigger: "b-trigger" }}
            styles={{ trigger: { paddingRight: 5 } }}
          >
            Section A
          </Accordion.Trigger>
          <Accordion.Panel
            classNames={{ panelContent: "b-panel-content" }}
            styles={{ panelContent: { paddingTop: 6 } }}
          >
            Content A
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    const root = document.querySelector(".a-root") as HTMLElement;
    expect(root).toHaveStyle({ marginTop: "2px" });
    const item = document.querySelector(".a-item") as HTMLElement;
    expect(item).toHaveClass("b-item");
    expect(item).toHaveStyle({ marginBottom: "4px" });
    expect(document.querySelector(".a-header")).toBeInTheDocument();
    const trigger = document.querySelector(".a-trigger") as HTMLElement;
    expect(trigger).toHaveClass("b-trigger");
    expect(trigger).toHaveStyle({ paddingLeft: "3px", paddingRight: "5px" });
    expect(document.querySelector(".a-content")).toHaveTextContent("Section A");
    expect(document.querySelector(".a-icon")).toHaveStyle({ color: "rgb(1, 2, 3)" });
    expect(document.querySelector(".a-extra")).toHaveTextContent("New");
    expect(document.querySelector(".a-panel")).toBeInTheDocument();
    const panelContent = document.querySelector(".a-panel-content") as HTMLElement;
    expect(panelContent).toHaveClass("b-panel-content");
    expect(panelContent).toHaveStyle({ paddingTop: "6px" });
  });
});
