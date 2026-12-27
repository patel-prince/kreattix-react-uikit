import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Heading", exact: true }).click();
});
test("Heading semantic levels, weight and overflow", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-heading-sample="' + id + '"]');
  for (let level = 1; level <= 6; level++)
    expect(await sample("level-" + level).evaluate((el) => el.tagName)).toBe("H" + level);
  await expect(sample("weight-semibold")).toHaveCSS("font-weight", "600");
  await expect(sample("truncate")).toHaveCSS("white-space", "nowrap");
  await expect(sample("truncate")).toHaveCSS("text-overflow", "ellipsis");
  for (const n of [1, 2, 3, 4, 5, 6])
    await expect(sample("clamp-" + n)).toHaveCSS("-webkit-line-clamp", String(n));
  await expect(sample("precedence")).toHaveCSS("white-space", "normal");
  await expect(sample("precedence")).toHaveCSS("-webkit-line-clamp", "2");
  expect(await sample("semantic-as").evaluate((el) => el.tagName)).toBe("H4");
  await expect(sample("span")).toHaveCSS("display", "block");
});
test("Heading playground and reference", async ({ page }) => {
  const playground = page.locator("[data-kx-heading-playground]");
  await playground.getByLabel("level", { exact: true }).selectOption("3");
  await playground.getByLabel("size", { exact: true }).selectOption("4xl");
  await playground.getByLabel("content", { exact: true }).fill("Custom <heading>");
  const preview = page.getByTestId("heading-playground-preview");
  expect(await preview.evaluate((el) => el.tagName)).toBe("H3");
  await expect(preview).toHaveText("Custom <heading>");
  await playground.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("heading-playground-code");
  await expect(code).toContainText("level={3}");
  await expect(code).toContainText('size="4xl"');
  await expect(code).toContainText('{"Custom <heading>"}');
  const table = page.getByRole("table", { name: "Heading Props", exact: true });
  await expect(table.getByRole("columnheader")).toHaveCount(4);
  await expect(table.getByRole("row")).toHaveCount(13);
});
test("Heading playground and table accessibility", async ({ page }) => {
  await page.addScriptTag({ content: axe.source });
  const check = async () => {
    for (const selector of ["[data-kx-heading-playground]", 'table[aria-label="Heading Props"]']) {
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
test("Heading responsive typography, defaults, RTL and clamp reset", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-heading-sample="' + id + '"]');
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(sample("responsive-size")).toHaveCSS("font-size", "14px");
  await expect(sample("responsive-size")).toHaveCSS("font-weight", "400");
  await expect(sample("responsive-default")).toHaveCSS("font-size", "30px");
  await expect(sample("responsive-default")).toHaveCSS("font-weight", "600");
  await expect(sample("responsive-clamp")).toHaveCSS("-webkit-line-clamp", "2");
  await expect(sample("responsive-truncate")).toHaveCSS("white-space", "nowrap");
  await page.setViewportSize({ width: 900, height: 800 });
  await expect(sample("responsive-size")).toHaveCSS("font-size", "36px");
  await expect(sample("responsive-size")).toHaveCSS("font-weight", "700");
  await expect(sample("responsive-size")).toHaveCSS("text-align", "center");
  expect(await sample("responsive-size").evaluate((el) => el.tagName)).toBe("H3");
  await expect(sample("responsive-family")).toHaveCSS("text-transform", "uppercase");
  await expect(sample("responsive-clamp")).toHaveCSS("-webkit-line-clamp", "4");
  await expect(sample("responsive-truncate")).toHaveCSS("white-space", "normal");
  await expect(sample("responsive-truncate")).toHaveCSS("-webkit-line-clamp", "3");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(sample("responsive-clamp")).toHaveCSS("-webkit-line-clamp", "none");
  await expect(sample("responsive-clamp")).toHaveCSS("overflow", "visible");
  await expect(sample("rtl-start")).toHaveCSS("direction", "rtl");
  await expect(sample("rtl-start")).toHaveCSS("text-align", "start");
  await expect(sample("rtl-end")).toHaveCSS("text-align", "end");
  await expect(sample("ltr-start")).toHaveCSS("text-align", "start");
  await expect(sample("ltr-end")).toHaveCSS("text-align", "end");
  await expect(sample("lineHeight-relaxed")).toHaveCSS("line-height", "42px");
  await expect(sample("letterSpacing-wide")).toHaveCSS("letter-spacing", "1.2px");
});

test("Shared typography preserves nested responsive styles and semantic headings", async ({
  page,
}) => {
  const heading = page.locator('[data-heading-sample="nested-heading"]');
  const text = page.locator('[data-heading-sample="nested-text"]');
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(heading).toHaveCSS("font-size", "18px");
  await expect(text).toHaveCSS("font-size", "16px");
  await expect(text).toHaveCSS("font-weight", "400");
  await page.setViewportSize({ width: 900, height: 800 });
  await expect(heading).toHaveCSS("font-size", "36px");
  await expect(text).toHaveCSS("font-size", "14px");
  expect(await heading.evaluate((el) => el.tagName)).toBe("H3");
  expect(await text.evaluate((el) => el.tagName)).toBe("SPAN");
  expect(await text.evaluate((el) => el.parentElement?.getAttribute("data-heading-sample"))).toBe(
    "nested-heading",
  );
});
