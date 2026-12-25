import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Row } from "./Row";
import { Col } from "../Col";
import { ThemeProvider } from "../ThemeProvider";

describe("Row and Col", () => {
  it("renders wrapping rows and forwards inherited Box and DOM props", () => {
    render(
      <Row data-testid="row" p={2} className="custom">
        <Col data-testid="col">A</Col>
      </Row>,
    );
    const row = screen.getByTestId("row");
    expect(row.className).toContain("display-flex");
    expect(row.className).toContain("wrap-wrap");
    expect(row.className).toContain("p-2");
    expect(row.className).toContain("custom");
    expect(screen.getByTestId("col")).toHaveTextContent("A");
    expect(screen.getByTestId("col")).not.toHaveAttribute("span");
  });
  it("resolves responsive counts, gutter, align and justify values", () => {
    render(
      <Row
        columns={{ xs: 12, md: 24, xl: 12 }}
        gutter={{ xs: 0, sm: 2, lg: 4 }}
        align={{ md: "center" }}
        justify={{ lg: "between" }}
        data-testid="row"
      />,
    );
    const el = screen.getByTestId("row");
    expect(el.style.getPropertyValue("--kx-rowcol-columns-xs")).toBe("12");
    expect(el.style.getPropertyValue("--kx-rowcol-columns-md")).toBe("24");
    expect(el.style.getPropertyValue("--kx-rowcol-columns-xl")).toBe("12");
    expect(el.style.getPropertyValue("--kx-rowcol-gutter-xs")).toBe("0px");
    expect(el.style.getPropertyValue("--kx-rowcol-gutter-lg")).toBe("var(--kx-space-4)");
    expect(el.style.getPropertyValue("--kx-flex-align-md")).toBe("center");
    expect(el.style.getPropertyValue("--kx-flex-justify-lg")).toBe("space-between");
  });
  it("resolves responsive span, offset and order, including zero and negative order", () => {
    render(
      <Row>
        <Col
          span={{ xs: "full", md: 8, xl: 24 }}
          offset={{ xs: 0, md: 3 }}
          order={{ xs: 0, md: -1 }}
          data-testid="col"
        />
      </Row>,
    );
    const el = screen.getByTestId("col");
    expect(el.style.getPropertyValue("--kx-rowcol-span-xs")).toBe("var(--kx-row-columns, 12)");
    expect(el.style.getPropertyValue("--kx-rowcol-span-md")).toBe("8");
    expect(el.style.getPropertyValue("--kx-rowcol-span-xl")).toBe("24");
    expect(el.style.getPropertyValue("--kx-rowcol-offset-xs")).toBe("0");
    expect(el.style.getPropertyValue("--kx-rowcol-offset-md")).toBe("3");
    expect(el.style.getPropertyValue("--kx-rowcol-order-md")).toBe("-1");
    for (const prop of ["span", "offset", "order"]) expect(el).not.toHaveAttribute(prop);
  });
  it("supports theme defaults with explicit overrides for both components", () => {
    render(
      <ThemeProvider
        components={{
          Row: { defaultProps: { columns: 24, gutter: 2 } },
          Col: { defaultProps: { span: 8 } },
        }}
      >
        <Row data-testid="row">
          <Col data-testid="default-col" />
          <Col data-testid="override-col" span={12} offset={0} />
        </Row>
        <Row columns={12} gutter={0} data-testid="override-row" />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("row").style.getPropertyValue("--kx-rowcol-columns-xs")).toBe("24");
    expect(
      screen.getByTestId("override-row").style.getPropertyValue("--kx-rowcol-columns-xs"),
    ).toBe("12");
    expect(screen.getByTestId("override-row").style.getPropertyValue("--kx-rowcol-gutter-xs")).toBe(
      "0px",
    );
    expect(screen.getByTestId("default-col").style.getPropertyValue("--kx-rowcol-span-xs")).toBe(
      "8",
    );
    expect(screen.getByTestId("override-col").style.getPropertyValue("--kx-rowcol-span-xs")).toBe(
      "12",
    );
  });
  it("preserves element semantics, refs and asChild composition", () => {
    const rowRef = createRef<HTMLElement>();
    const colRef = createRef<HTMLElement>();
    render(
      <Row as="section" aria-label="layout" ref={rowRef}>
        <Col asChild ref={colRef as React.Ref<HTMLDivElement>} span={6}>
          <article data-testid="article">A</article>
        </Col>
      </Row>,
    );
    expect(rowRef.current).toBe(screen.getByRole("region", { name: "layout" }));
    expect(colRef.current).toBe(screen.getByTestId("article"));
    expect(screen.getByTestId("article").className).toContain("span-responsive-xs");
  });
  it("ignores invalid JavaScript inputs safely without emitting invalid CSS", () => {
    render(
      <Row columns={17 as 12} gutter={-1 as 0} data-testid="row">
        <Col span={0 as 1} offset={999 as 0} order={1.5} data-testid="col" />
      </Row>,
    );
    expect(screen.getByTestId("row").style.getPropertyValue("--kx-rowcol-columns-xs")).toBe("");
    expect(screen.getByTestId("row").style.getPropertyValue("--kx-rowcol-gutter-xs")).toBe("");
    expect(screen.getByTestId("col").style.getPropertyValue("--kx-rowcol-span-xs")).toBe("");
    expect(screen.getByTestId("col").style.getPropertyValue("--kx-rowcol-offset-xs")).toBe("");
    expect(screen.getByTestId("col").style.getPropertyValue("--kx-rowcol-order-xs")).toBe("");
  });
  it("does not copy parent breakpoint modifiers onto nested rows or columns", () => {
    render(
      <Row columns={{ xs: 24, md: 12 }} gutter={{ md: 4 }}>
        <Col span={{ md: 12 }} offset={{ md: 1 }}>
          <Row data-testid="nested">
            <Col data-testid="inner-col" />
          </Row>
        </Col>
      </Row>,
    );
    expect(screen.getByTestId("nested").className).not.toContain("columns-responsive-md");
    expect(screen.getByTestId("nested").className).not.toContain("gutter-responsive-md");
    expect(screen.getByTestId("inner-col").className).not.toContain("span-responsive-md");
    expect(screen.getByTestId("inner-col").className).not.toContain("offset-responsive-md");
  });
});
