import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Grid } from "./Grid";
import { ThemeProvider } from "../ThemeProvider";

describe("Grid", () => {
  it("renders with default 1 column", () => {
    render(
      <Grid data-testid="grid">
        <span>A</span>
        <span>B</span>
      </Grid>,
    );
    const el = screen.getByTestId("grid");
    expect(el.className).toContain("grid");
    expect(el.className).toContain("cols-1");
  });

  it("supports columns, gap, flow, and Grid.Item spans", () => {
    render(
      <Grid data-testid="grid" columns={3} gap={4} flow="dense">
        <Grid.Item data-testid="item" colSpan={2} rowSpan={2}>
          Span
        </Grid.Item>
      </Grid>,
    );
    const grid = screen.getByTestId("grid");
    const item = screen.getByTestId("item");
    expect(grid.className).toContain("cols-3");
    expect(grid.className).toContain("gap-4");
    expect(grid.className).toContain("flow-dense");
    expect(item.className).toContain("colSpan-2");
    expect(item.className).toContain("rowSpan-2");
  });

  it("respects ThemeProvider Grid defaultProps", () => {
    render(
      <ThemeProvider components={{ Grid: { defaultProps: { columns: 4, gap: 2 } } }}>
        <Grid data-testid="grid">
          <span>A</span>
        </Grid>
      </ThemeProvider>,
    );
    const el = screen.getByTestId("grid");
    expect(el.className).toContain("cols-4");
    expect(el.className).toContain("gap-2");
  });

  it("supports all track counts and isolated responsive rows/columns", () => {
    render(
      <Grid columns={{ xs: 12, md: 7 }} data-testid="parent">
        <Grid columns={{ md: 9 }} rows={{ xs: 2, lg: 12 }} data-testid="child" />
      </Grid>,
    );
    const parent = screen.getByTestId("parent");
    const child = screen.getByTestId("child");
    expect(parent.className).toContain("cols-responsive-xs");
    expect(parent.style.getPropertyValue("--kx-grid-cols-md")).toBe("repeat(7, minmax(0, 1fr))");
    expect(child.className).toContain("cols-1");
    expect(child.className).toContain("cols-responsive-md");
    expect(child.style.getPropertyValue("--kx-grid-cols-xs")).toBe("");
    expect(child.style.getPropertyValue("--kx-grid-cols-md")).toBe("repeat(9, minmax(0, 1fr))");
    expect(child.style.getPropertyValue("--kx-grid-rows-lg")).toBe("repeat(12, minmax(0, 1fr))");
  });

  it("supports responsive flow, item alignment, axis gaps and spans", () => {
    render(
      <Grid
        data-testid="g"
        gap={{ xs: 0, md: 4 }}
        rowGap={{ sm: 2 }}
        columnGap={{ md: 0 }}
        flow={{ sm: "col-dense" }}
        align={{ xs: "start", lg: "stretch" }}
        justify={{ md: "center" }}
      >
        <Grid.Item data-testid="i" colSpan={{ xs: 1, md: 12 }} rowSpan={{ xs: 2, lg: "full" }} />
      </Grid>,
    );
    const el = screen.getByTestId("g"),
      it = screen.getByTestId("i");
    expect(el.style.getPropertyValue("--kx-gap-xs")).toBe("0px");
    expect(el.style.getPropertyValue("--kx-grid-rowGap-sm")).toBe("var(--kx-space-2)");
    expect(el.style.getPropertyValue("--kx-grid-colGap-md")).toBe("0px");
    expect(el.style.getPropertyValue("--kx-grid-flow-sm")).toBe("column dense");
    expect(el.style.getPropertyValue("--kx-grid-align-lg")).toBe("stretch");
    expect(el.style.getPropertyValue("--kx-grid-justify-md")).toBe("center");
    expect(it.style.getPropertyValue("--kx-grid-colSpan-md")).toBe("span 12 / span 12");
    expect(it.style.getPropertyValue("--kx-grid-rowSpan-lg")).toBe("1 / -1");
  });

  it("resolves advanced tracks and content alignment with responsive precedence", () => {
    render(
      <Grid
        data-testid="g"
        columns={{ xs: 2, md: 4 }}
        templateColumns={{ xs: "80px 1fr", lg: "repeat(2, 1fr)" }}
        templateRows="32px 1fr"
        autoRows={{ xs: "24px", md: "48px" }}
        autoColumns="40px"
        alignContent={{ xs: "between", md: "stretch" }}
        justifyContent="evenly"
      />,
    );
    const style = screen.getByTestId("g").style;
    expect(style.getPropertyValue("--kx-grid-cols-xs")).toBe("80px 1fr");
    expect(style.getPropertyValue("--kx-grid-cols-md")).toBe("repeat(4, minmax(0, 1fr))");
    expect(style.getPropertyValue("--kx-grid-cols-lg")).toBe("repeat(2, 1fr)");
    expect(style.getPropertyValue("--kx-grid-rows-xs")).toBe("32px 1fr");
    expect(style.getPropertyValue("--kx-grid-autoRows-md")).toBe("48px");
    expect(style.getPropertyValue("--kx-grid-autoColumns-xs")).toBe("40px");
    expect(style.getPropertyValue("--kx-grid-alignContent-xs")).toBe("space-between");
    expect(style.getPropertyValue("--kx-grid-justifyContent-xs")).toBe("space-evenly");
  });
  it("combines responsive placement with ranges, spans and item alignment", () => {
    render(
      <Grid>
        <Grid.Item
          data-testid="item"
          colStart={{ xs: 2, lg: 4 }}
          colSpan={{ xs: 2, md: 3 }}
          colEnd={{ lg: -1 }}
          rowEnd={4}
          rowSpan={{ xs: 2, md: "full" }}
          alignSelf={{ md: "center" }}
          justifySelf="end"
        />
        <Grid.Item data-testid="invalid" colStart={0} rowStart={1.5} />
      </Grid>,
    );
    const style = screen.getByTestId("item").style;
    expect(style.getPropertyValue("--kx-grid-colSpan-xs")).toBe("2 / span 2");
    expect(style.getPropertyValue("--kx-grid-colSpan-md")).toBe("2 / span 3");
    expect(style.getPropertyValue("--kx-grid-colSpan-lg")).toBe("4 / -1");
    expect(style.getPropertyValue("--kx-grid-rowSpan-xs")).toBe("span 2 / 4");
    expect(style.getPropertyValue("--kx-grid-rowSpan-md")).toBe("1 / 4");
    expect(style.getPropertyValue("--kx-grid-alignSelf-md")).toBe("center");
    expect(style.getPropertyValue("--kx-grid-justifySelf-xs")).toBe("end");
    expect(screen.getByTestId("invalid").style.getPropertyValue("--kx-grid-colSpan-xs")).toBe("");
  });
});
