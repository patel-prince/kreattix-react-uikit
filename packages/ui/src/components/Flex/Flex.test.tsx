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

  it("uses explicit breakpoint direction classes without inherited variables", () => {
    render(
      <Flex direction={{ xs: "column-reverse", md: "row-reverse" }}>
        <Flex data-testid="nested" direction={{ md: "column" }} />
      </Flex>,
    );
    const nested = screen.getByTestId("nested");
    expect(nested.className).toContain("direction-row");
    expect(nested.className).toContain("direction-md-column");
    expect(nested.style.getPropertyValue("--kx-fd-md")).toBe("");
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

  it("preserves zero responsive gap and explicit axis modifiers", () => {
    render(<Flex data-testid="gap" gap={{ xs: 0, md: 4 }} rowGap={0} columnGap={2} />);
    const element = screen.getByTestId("gap");
    expect(element.className).toContain("gap-responsive");
    expect(element.className).toContain("rowGap-0");
    expect(element.className).toContain("colGap-2");
    expect(element.style.getPropertyValue("--kx-gap-xs")).toBe("0px");
    expect(element.style.getPropertyValue("--kx-gap-md")).toBe("var(--kx-space-4)");
  });

  it("supports explicit numeric and false item modifiers", () => {
    render(
      <Flex>
        <Flex.Item
          data-testid="item"
          grow={false}
          shrink={0}
          basis={0}
          alignSelf="baseline"
          order={-1}
        />
      </Flex>,
    );
    const item = screen.getByTestId("item");
    expect(item.className).toContain("grow-0");
    expect(item.className).toContain("shrink-0");
    expect(item.className).toContain("basis-0");
    expect(item.className).toContain("alignSelf-baseline");
    expect(item.style.order).toBe("-1");
  });

  it("supports responsive align, justify, alignContent, wrap and axis gaps", () => {
    render(
      <Flex
        data-testid="extended"
        align={{ md: "end" }}
        justify={{ xs: "between" }}
        alignContent={{ lg: "stretch" }}
        wrap={{ sm: "wrap" }}
        rowGap={{ xs: 0 }}
        columnGap={{ md: 4 }}
      />,
    );
    const element = screen.getByTestId("extended");
    expect(element.style.getPropertyValue("--kx-flex-align-md")).toBe("flex-end");
    expect(element.style.getPropertyValue("--kx-flex-justify-xs")).toBe("space-between");
    expect(element.style.getPropertyValue("--kx-flex-alignContent-lg")).toBe("stretch");
    expect(element.style.getPropertyValue("--kx-flex-wrap-sm")).toBe("wrap");
    expect(element.style.getPropertyValue("--kx-flex-rowGap-xs")).toBe("0px");
    expect(element.style.getPropertyValue("--kx-flex-colGap-md")).toBe("var(--kx-space-4)");
  });

  it("resolves flexible ratios and bases without emitting invalid ratios", () => {
    render(
      <Flex.Item
        data-testid="extended-item"
        grow={{ xs: false, md: 2.5 }}
        shrink={-1}
        basis={{ xs: 8, md: "50%" }}
        alignSelf={{ md: "end" }}
      />,
    );
    const item = screen.getByTestId("extended-item");
    expect(item.style.getPropertyValue("--kx-flex-grow-xs")).toBe("0");
    expect(item.style.getPropertyValue("--kx-flex-grow-md")).toBe("2.5");
    expect(item.style.getPropertyValue("--kx-flex-shrink-xs")).toBe("");
    expect(item.style.getPropertyValue("--kx-flex-basis-xs")).toBe("var(--kx-size-8)");
    expect(item.style.getPropertyValue("--kx-flex-basis-md")).toBe("50%");
    expect(item.style.getPropertyValue("--kx-flex-alignSelf-md")).toBe("flex-end");
  });
});
