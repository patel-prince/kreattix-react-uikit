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
});
