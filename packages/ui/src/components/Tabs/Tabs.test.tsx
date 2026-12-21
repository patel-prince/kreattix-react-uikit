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
    expect(root.className).toContain("variant-pill");
    expect(root.className).toContain("color-success");
    expect(root.className).toContain("orientation-vertical");
    expect(root.className).toContain("fullWidth");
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
});
