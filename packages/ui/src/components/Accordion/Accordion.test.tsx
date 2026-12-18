import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Accordion } from "./Accordion";

describe("Accordion", () => {
  it("expands and collapses items on trigger click", () => {
    const onValueChange = vi.fn();
    render(
      <Accordion defaultValue={["a"]} onValueChange={onValueChange}>
        <Accordion.Item value="a">
          <Accordion.Trigger>Section A</Accordion.Trigger>
          <Accordion.Panel>Content A</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Trigger>Section B</Accordion.Trigger>
          <Accordion.Panel>Content B</Accordion.Panel>
        </Accordion.Item>
      </Accordion>,
    );
    expect(screen.getByText("Content A")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Section B" }));
    expect(onValueChange).toHaveBeenCalledWith(["b"]);
    expect(screen.getByText("Content B")).toBeVisible();
  });
});
