import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Tabs, type TabsProps } from "./Tabs";

function Demo(props: Partial<TabsProps> = {}) {
  return (
    <Tabs defaultValue="a" {...props}>
      <Tabs.List aria-label="Sections">
        <Tabs.Tab value="a">Tab A</Tabs.Tab>
        <Tabs.Tab value="b">Tab B</Tabs.Tab>
        <Tabs.Tab value="c" disabled>
          Tab C
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="a">Panel A</Tabs.Panel>
      <Tabs.Panel value="b">Panel B</Tabs.Panel>
      <Tabs.Panel value="c">Panel C</Tabs.Panel>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("renders tabs and switches panels on click", () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    expect(screen.getByText("Panel A")).toBeVisible();
    fireEvent.click(screen.getByRole("tab", { name: "Tab B" }));
    expect(onValueChange).toHaveBeenLastCalledWith("b", expect.anything());
    expect(screen.getByText("Panel B")).toBeVisible();
    expect(screen.queryByText("Panel A")).toBeNull();
  });

  it("sends event details so the change can be cancelled", () => {
    const onValueChange = vi.fn((_value, details) => details.cancel());
    render(<Demo onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("tab", { name: "Tab B" }));
    const details = onValueChange.mock.calls[0][1];
    expect(details).toBeDefined();
    expect(typeof details.cancel).toBe("function");
    expect(screen.getByText("Panel A")).toBeVisible();
    expect(screen.queryByText("Panel B")).toBeNull();
  });

  it("works as a controlled component", () => {
    const onValueChange = vi.fn();
    render(<Demo value="b" onValueChange={onValueChange} />);
    expect(screen.getByText("Panel B")).toBeVisible();
    fireEvent.click(screen.getByRole("tab", { name: "Tab A" }));
    expect(onValueChange).toHaveBeenLastCalledWith("a", expect.anything());
    expect(screen.getByText("Panel B")).toBeVisible();
    expect(screen.queryByText("Panel A")).toBeNull();
  });

  it("does not select a disabled tab", () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    const tab = screen.getByRole("tab", { name: "Tab C" });
    expect(tab).toHaveAttribute("data-disabled");
    fireEvent.click(tab);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByText("Panel A")).toBeVisible();
  });

  it("keeps closed panel content mounted when keepMounted is set", () => {
    render(
      <Tabs defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">Tab A</Tabs.Tab>
          <Tabs.Tab value="b">Tab B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b" keepMounted>
          Panel B
        </Tabs.Panel>
      </Tabs>,
    );
    expect(screen.getByText("Panel B")).toBeInTheDocument();
  });

  it("forwards props, classes and icons to root, list and tab", () => {
    render(
      <Demo
        id="settings-tabs"
        className="custom-root"
        orientation="vertical"
        variant="pill"
        color="success"
        fullWidth
      />,
    );
    const root = document.getElementById("settings-tabs") as HTMLElement;
    expect(root.className).toContain("custom-root");
    expect(root).toHaveAttribute("data-variant", "pill");
    expect(root.className).toContain("color-success");
    expect(root.className).toContain("orientation-vertical");
    expect(root).toHaveAttribute("data-full-width", "true");
    expect(screen.getByRole("tablist", { name: "Sections" })).toBeInTheDocument();
    expect(root).toHaveAttribute("data-orientation", "vertical");
  });

  it("renders a tab icon and keeps custom classes", () => {
    render(
      <Tabs defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a" icon={<span data-testid="tab-icon" />} className="custom-tab">
            Tab A
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
      </Tabs>,
    );
    expect(screen.getByTestId("tab-icon")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tab A" }).className).toContain("custom-tab");
  });
  it("isolates nested appearance from an outer vertical full-width pill", () => {
    render(
      <Tabs
        defaultValue="outer"
        variant="pill"
        orientation="vertical"
        size="lg"
        fullWidth
        color="danger"
      >
        <Tabs.List aria-label="Outer">
          <Tabs.Tab value="outer">Outer</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="outer">
          <Tabs defaultValue="inner" variant="underline" size="sm" color="success">
            <Tabs.List aria-label="Inner">
              <Tabs.Tab value="inner">Inner</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="inner">Inner content</Tabs.Panel>
          </Tabs>
        </Tabs.Panel>
      </Tabs>,
    );
    expect(screen.getByRole("tablist", { name: "Outer" })).toHaveAttribute(
      "data-kx-orientation",
      "vertical",
    );
    const inner = screen.getByRole("tablist", { name: "Inner" });
    expect(inner).toHaveAttribute("data-variant", "underline");
    expect(inner).toHaveAttribute("data-kx-orientation", "horizontal");
    expect(inner).not.toHaveAttribute("data-full-width");
    expect(screen.getByRole("tab", { name: "Inner" })).toHaveAttribute("data-size", "sm");
  });

  it("preserves native state callbacks and supports no active tab", () => {
    const onValueChange = vi.fn();
    render(
      <Tabs
        value={null}
        onValueChange={onValueChange}
        className={(state) => state.orientation + "-root"}
      >
        <Tabs.List align="end" aria-label="Zero">
          <Tabs.Tab value="a" endIcon={<span data-testid="trailing" />}>
            A
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
      </Tabs>,
    );
    const tab = screen.getByRole("tab", { name: "A" });
    expect(tab).toHaveAttribute("aria-selected", "false");
    expect(screen.queryByText("Panel A")).toBeNull();
    expect(screen.getByRole("tablist", { name: "Zero" })).toHaveAttribute("data-align", "end");
    expect(screen.getByTestId("trailing")).toBeInTheDocument();
    fireEvent.click(tab);
    expect(onValueChange).toHaveBeenCalledWith("a", expect.anything());
  });
  it("supports wrap on horizontal lists and preserves vertical scrolling", () => {
    const { rerender } = render(
      <Tabs defaultValue="a">
        <Tabs.List aria-label="Wrap" overflow="wrap">
          <Tabs.Tab value="a">A</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel</Tabs.Panel>
      </Tabs>,
    );
    expect(screen.getByRole("tablist", { name: "Wrap" })).toHaveAttribute("data-overflow", "wrap");
    rerender(
      <Tabs defaultValue="a" orientation="vertical">
        <Tabs.List aria-label="Wrap" overflow="wrap">
          <Tabs.Tab value="a">A</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel</Tabs.Panel>
      </Tabs>,
    );
    expect(screen.getByRole("tablist", { name: "Wrap" })).toHaveAttribute(
      "data-overflow",
      "scroll",
    );
  });
  it("renders add outside tablist and closes with an independent sibling control or Delete key", () => {
    const onAdd = vi.fn(),
      onClose = vi.fn(),
      onChange = vi.fn();
    render(
      <Tabs defaultValue="a" onValueChange={onChange}>
        <Tabs.List aria-label="Documents" addable onAdd={onAdd}>
          <Tabs.Tab value="a" closable onClose={onClose}>
            Doc A
          </Tabs.Tab>
          <Tabs.Tab value="b" closable onClose={onClose}>
            Doc B
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">A content</Tabs.Panel>
        <Tabs.Panel value="b">B content</Tabs.Panel>
      </Tabs>,
    );
    const list = screen.getByRole("tablist", { name: "Documents" });
    const add = screen.getByRole("button", { name: "Add tab" });
    expect(list.contains(add)).toBe(false);
    fireEvent.click(add);
    expect(onAdd).toHaveBeenCalledTimes(1);
    const tab = screen.getByRole("tab", { name: "Doc B" });
    const close = screen.getByLabelText("Close Doc B");
    expect(tab.contains(close)).toBe(false);
    fireEvent.click(close);
    expect(onClose).toHaveBeenLastCalledWith("b", expect.anything());
    expect(onChange).not.toHaveBeenCalled();
    expect(tab).toHaveAttribute("aria-keyshortcuts", "Delete");
    fireEvent.keyDown(tab, { key: "Delete" });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
