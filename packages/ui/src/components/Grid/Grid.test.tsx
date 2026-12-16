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
});
