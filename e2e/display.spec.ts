import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Display", exact: true }).click();
});
test("Display size scale and independent semantics", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-display-sample="' + id + '"]');
  for (const [size, px] of [
    [1, 36],
    [2, 48],
    [3, 60],
    [4, 72],
    [5, 96],
  ])
    await expect(sample("size-" + size)).toHaveCSS("font-size", px + "px");
  await expect(sample("size-2")).toHaveCSS("font-weight", "700");
  await expect(sample("size-2")).toHaveCSS("line-height", "52.8px");
  expect(await sample("hero").evaluate((el) => el.tagName)).toBe("H1");
  expect(await sample("metric").evaluate((el) => el.tagName)).toBe("DIV");
  await expect(sample("combined")).toHaveCSS("text-decoration-line", "underline line-through");
  await expect(sample("truncate")).toHaveCSS("text-overflow", "ellipsis");
  await expect(sample("precedence")).toHaveCSS("white-space", "normal");
  await expect(sample("precedence")).toHaveCSS("-webkit-line-clamp", "2");
});

test("Display responsive fallback, nested typography and RTL", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-display-sample="' + id + '"]');
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(sample("responsive")).toHaveCSS("font-size", "36px");
  await expect(sample("responsive")).toHaveCSS("font-weight", "500");
  await expect(sample("fallback")).toHaveCSS("font-size", "48px");
  await expect(sample("fallback")).toHaveCSS("font-weight", "700");
  await expect(sample("responsive-overflow")).toHaveCSS("white-space", "nowrap");
  await expect(sample("nested-text")).toHaveCSS("font-size", "16px");
  await page.setViewportSize({ width: 900, height: 800 });
  await expect(sample("responsive")).toHaveCSS("font-size", "72px");
  await expect(sample("responsive")).toHaveCSS("font-weight", "800");
  await expect(sample("responsive")).toHaveCSS("text-align", "center");
  expect(await sample("responsive").evaluate((el) => el.tagName)).toBe("H2");
  await expect(sample("fallback")).toHaveCSS("font-size", "60px");
  await expect(sample("fallback")).toHaveCSS("font-weight", "400");
  await expect(sample("responsive-overflow")).toHaveCSS("-webkit-line-clamp", "2");
  await expect(sample("nested-text")).toHaveCSS("font-size", "14px");
  await expect(sample("rtl-start")).toHaveCSS("direction", "rtl");
  await expect(sample("rtl-start")).toHaveCSS("text-align", "start");
  await expect(sample("rtl-end")).toHaveCSS("text-align", "end");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(sample("responsive-overflow")).toHaveCSS("-webkit-line-clamp", "none");
  await expect(sample("responsive-overflow")).toHaveCSS("overflow", "visible");
});

test("Display playground and props reference", async ({ page }) => {
  const playground = page.locator("[data-kx-display-playground]");
  await playground.getByLabel("size", { exact: true }).selectOption("5");
  await playground.getByLabel("content", { exact: true }).fill("Custom <display>");
  const preview = page.getByTestId("display-playground-preview");
  await expect(preview).toHaveText("Custom <display>");
  await expect(preview).toHaveCSS("font-size", "96px");
  await playground.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("display-playground-code");
  await expect(code).toContainText("size={5}");
  await playground.getByLabel("Display breakpoint").selectOption("xs");
  await playground.getByLabel("size", { exact: true }).selectOption("1");
  await playground.getByLabel("Display breakpoint").selectOption("md");
  await playground.getByLabel("size", { exact: true }).selectOption("4");
  await expect(code).toContainText("size={{ xs: 1, md: 4 }}");
  await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(preview).toHaveCSS("font-size", "36px");
  await page.setViewportSize({ width: 900, height: 800 });
  await expect(preview).toHaveCSS("font-size", "72px");
  await playground.getByRole("button", { name: "Show Code", exact: true }).click();
  await expect(code).toContainText('{"Custom <display>"}');
  const table = page.getByRole("table", { name: "Display Props", exact: true });
  await expect(table.getByRole("columnheader")).toHaveCount(4);
  await expect(table.getByRole("row")).toHaveCount(15);
  await expect(
    table.getByRole("row").filter({ hasText: "ResponsiveValue<1 | 2 | 3 | 4 | 5>" }),
  ).toHaveCount(1);
});

test("Display playground and table accessibility in both themes", async ({ page }) => {
  await page.addScriptTag({ content: axe.source });
  const check = async () => {
    for (const selector of ["[data-kx-display-playground]", 'table[aria-label="Display Props"]']) {
      await waitForVisualSettled(page, selector);
      const violations = await page.evaluate(async (selector) => {
        const result = await (window as unknown as { axe: typeof axe }).axe.run(
          document.querySelector(selector)!,
        );
        return result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
      }, selector);
      expect(violations).toEqual([]);
    }
  };
  await check();
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await check();
});
