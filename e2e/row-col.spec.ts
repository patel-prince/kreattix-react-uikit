import { expect, test, type Locator } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Row & Col", exact: true }).click();
});
async function geometry(row: Locator) {
  return row.evaluate((node) => {
    const r = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    return {
      width: r.width,
      left: r.left,
      right: r.right,
      columns: Number(style.getPropertyValue("--kx-row-columns")),
      gap: parseFloat(style.columnGap),
      items: [...node.children].map((child) => {
        const rect = child.getBoundingClientRect();
        return {
          width: rect.width,
          left: rect.left,
          right: rect.right,
          top: rect.top,
          bottom: rect.bottom,
        };
      }),
    };
  });
}
function widthFor(width: number, gap: number, columns: number, span: number) {
  return ((width + gap) / columns) * span - gap;
}
test("12/24 track sizes include gutters and wrap without overflow", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-row-sample="' + id + '"]');
  for (const viewport of [500, 768, 1280, 1600]) {
    await page.setViewportSize({ width: viewport, height: 800 });
    for (const [id, spans, count] of [
      ["default", [4, 4, 4], 12],
      ["twelve", [3, 9], 12],
      ["twentyfour", [9, 15], 24],
      ["wrap", [8, 8, 4], 12],
    ] as const) {
      const g = await geometry(sample(id));
      expect(g.columns).toBe(count);
      for (let i = 0; i < spans.length; i++) {
        expect(Math.abs(g.items[i].width - widthFor(g.width, g.gap, count, spans[i]))).toBeLessThan(
          1,
        );
        expect(g.items[i].left).toBeGreaterThanOrEqual(g.left - 1);
        expect(g.items[i].right).toBeLessThanOrEqual(g.right + 1);
      }
      if (id === "wrap") {
        expect(g.items[1].top).toBeGreaterThan(g.items[0].bottom);
        expect(g.items[2].top).toBe(g.items[1].top);
      } else {
        expect(g.items[0].top).toBe(g.items.at(-1)!.top);
      }
    }
  }
});
test("responsive column counts, spans, gutters, offsets, align and order resolve at breakpoints", async ({
  page,
}) => {
  const sample = (id: string) => page.locator('[data-row-sample="' + id + '"]');
  await page.setViewportSize({ width: 500, height: 800 });
  let g = await geometry(sample("responsive"));
  expect(g.columns).toBe(12);
  expect(g.gap).toBe(8);
  expect(Math.abs(g.items[0].width - g.width)).toBeLessThan(1);
  expect(g.items[1].top).toBeGreaterThan(g.items[0].bottom);
  await expect(sample("responsive-align")).toHaveCSS("align-items", /^(flex-|flow-)?start$/);
  await expect(sample("order").locator("[data-row-col=A]")).toHaveCSS("order", "0");
  await page.setViewportSize({ width: 1024, height: 800 });
  g = await geometry(sample("responsive"));
  expect(g.columns).toBe(24);
  expect(g.gap).toBe(16);
  expect(g.items[0].top).toBe(g.items[1].top);
  expect(Math.abs(g.items[0].width - widthFor(g.width, g.gap, 24, 8))).toBeLessThan(1);
  expect(Math.abs(g.items[1].width - widthFor(g.width, g.gap, 24, 16))).toBeLessThan(1);
  await expect(sample("responsive-align")).toHaveCSS("align-items", "center");
  await expect(sample("responsive-align")).toHaveCSS("justify-content", "space-between");
  await expect(sample("order").locator("[data-row-col=B]")).toHaveCSS("order", "-1");
  const ordered = await geometry(sample("order"));
  expect(ordered.items[1].left).toBeLessThan(ordered.items[0].left);
  const offset = await geometry(sample("responsive-offset"));
  expect(
    Math.abs(offset.items[0].left - offset.left - ((offset.width + offset.gap) / 12) * 3),
  ).toBeLessThan(1);
});
test("offsets are logical, oversized spans clamp, and nested rows own their track count", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const sample = (id: string) => page.locator('[data-row-sample="' + id + '"]');
  let g = await geometry(sample("offset"));
  expect(Math.abs(g.items[0].left - g.left - ((g.width + g.gap) / 12) * 3)).toBeLessThan(1);
  await sample("offset").evaluate((node) => node.setAttribute("dir", "rtl"));
  g = await geometry(sample("offset"));
  expect(Math.abs(g.right - g.items[0].right - ((g.width + g.gap) / 12) * 3)).toBeLessThan(1);
  for (const id of ["clamp", "full"]) {
    g = await geometry(sample(id));
    expect(Math.abs(g.items[0].width - g.width)).toBeLessThan(1);
    expect(Math.abs(g.items[0].left - g.left)).toBeLessThan(1);
  }
  const inner = await geometry(sample("nested-inner"));
  const outer = await geometry(sample("nested-outer"));
  expect(outer.columns).toBe(24);
  expect(outer.gap).toBe(16);
  expect(inner.columns).toBe(12);
  expect(inner.gap).toBe(8);
  expect(Math.abs(inner.items[0].width - widthFor(inner.width, inner.gap, 12, 6))).toBeLessThan(1);
});
test("all gutter options, alignment and justify render matching styles", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-row-sample="' + id + '"]');
  for (const n of [0, 1, 2, 3, 4, 5, 6, 8, 10, 12])
    await expect(sample("gutter-" + n)).toHaveCSS("gap", n * 4 + "px");
  for (const n of ["center", "stretch", "baseline"])
    await expect(sample("align-" + n)).toHaveCSS("align-items", n);
  for (const n of ["between", "around", "evenly"])
    await expect(sample("justify-" + n)).toHaveCSS("justify-content", "space-" + n);
});
test("Row & Col Playground changes responsive props and generates exact JSX at a constant height", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const section = page.locator("[data-kx-row-playground]");
  const workspace = page.getByTestId("row-playground-workspace");
  const height = (await workspace.boundingBox())!.height;
  await section.getByLabel("Row breakpoint").selectOption("md");
  await section.getByLabel("columns", { exact: true }).selectOption("24");
  await section.getByLabel("gutter", { exact: true }).selectOption("4");
  await section.getByRole("button", { name: "Col", exact: true }).click();
  await section.getByLabel("span", { exact: true }).selectOption("12");
  await section.getByLabel("offset", { exact: true }).selectOption("3");
  await section.getByLabel("order", { exact: true }).fill("-1");
  const preview = page.getByTestId("row-playground-preview");
  await expect(preview).toHaveCSS("gap", "16px");
  await expect(preview.locator("[data-col=B]")).toHaveCSS("order", "-1");
  await section.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("row-playground-code");
  await expect(code).toContainText("import { Row, Col }");
  await expect(code).toContainText("columns={{ xs: 12, md: 24 }}");
  await expect(code).toContainText("gutter={{ xs: 3, md: 4 }}");
  await expect(code).toContainText("span={{ xs: 6, md: 12 }}");
  await expect(code).toContainText("offset={{ md: 3 }}");
  await expect(code).toContainText("order={{ md: -1 }}");
  expect((await workspace.boundingBox())!.height).toBe(height);
  await section.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(code).toContainText("span={6}");
  await expect(code).not.toContainText("offset={{ md: 3 }}");
});
test("Row & Col docs, playground and both props tables pass accessibility", async ({ page }) => {
  await page.addScriptTag({ content: axe.source });
  for (const [name, count] of [
    ["Row Props", 5],
    ["Col Props", 4],
  ] as const) {
    const table = page.getByRole("table", { name, exact: true });
    await expect(table.getByRole("columnheader")).toHaveCount(4);
    await expect(table.getByRole("row")).toHaveCount(count);
  }
  async function check() {
    for (const selector of [
      "[data-kx-row-playground]",
      "[data-kx-row-sizes]",
      "[data-kx-row-gutter]",
      "[data-kx-row-align]",
      "[data-kx-row-placement]",
      'table[aria-label="Row Props"]',
      'table[aria-label="Col Props"]',
    ]) {
      await waitForVisualSettled(page, selector);
      const findings = await page.evaluate(async (selector) => {
        const node = document.querySelector(selector)!;
        const result = await (window as unknown as { axe: typeof axe }).axe.run(node);
        return result.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target.join(" ")),
        }));
      }, selector);
      expect(findings, selector).toEqual([]);
    }
  }
  await check();
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await check();
});
