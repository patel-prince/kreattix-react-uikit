import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Flex } from "./Flex";

describe("Flex", () => {
  it("renders flex container with direction, align, justify, and gap", () => {
    render(
      <Flex data-testid="flex" direction="column" align="center" justify="between" gap={4}>
        <div>A</div>
        <div>B</div>
      </Flex>,
    );

    const el = screen.getByTestId("flex");
    expect(el.className).toContain("display-flex");
    expect(el.className).toContain("direction-column");
    expect(el.className).toContain("align-center");
    expect(el.className).toContain("justify-between");
    expect(el.className).toContain("gap-4");
  });

  it("supports inline and Flex.Item", () => {
    render(
      <Flex data-testid="flex" inline>
        <Flex.Item data-testid="item" grow alignSelf="end">
          Item
        </Flex.Item>
      </Flex>,
    );

    expect(screen.getByTestId("flex").className).toContain("display-inline-flex");
    const item = screen.getByTestId("item");
    expect(item.className).toContain("grow-1");
    expect(item.className).toContain("alignSelf-end");
  });
});
