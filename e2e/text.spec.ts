import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Text", exact: true }).click();
});
test("Text decorations, clamp precedence, and semantic elements", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-text-sample="' + id + '"]');
  await expect(sample("combined")).toHaveCSS("text-decoration-line", "underline line-through");
  await expect(sample("truncate")).toHaveCSS("white-space", "nowrap");
  await expect(sample("truncate")).toHaveCSS("text-overflow", "ellipsis");
  for (const lines of [1, 2, 3, 4, 5, 6])
    await expect(sample("clamp-" + lines)).toHaveCSS("-webkit-line-clamp", String(lines));
  await expect(sample("clamp-precedence")).toHaveCSS("white-space", "normal");
  await expect(sample("clamp-precedence")).toHaveCSS("-webkit-line-clamp", "2");
  expect(await sample("span").evaluate((el) => el.tagName)).toBe("SPAN");
  expect(await sample("strong").evaluate((el) => el.tagName)).toBe("STRONG");
});
test("Text playground and props reference", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const playground = page.locator("[data-kx-text-playground]");
  await playground.getByLabel("size", { exact: true }).selectOption("lg");
  await playground.getByLabel("content", { exact: true }).fill("Custom <text>");
  await expect(page.getByTestId("text-playground-preview")).toContainText("Custom <text>");
  await playground.getByRole("button", { name: "Appearance", exact: true }).click();
  await playground.getByLabel("underline", { exact: true }).selectOption("true");
  await playground.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("text-playground-code");
  await expect(code).toContainText('size="lg"');
  await expect(code).toContainText("underline");
  await expect(code).toContainText('{"Custom <text>"}');
  const table = page.getByRole("table", { name: "Text Props", exact: true });
  await expect(table.getByRole("columnheader")).toHaveCount(4);
  await expect(table.getByRole("row")).toHaveCount(15);
  await playground.getByRole("button", { name: "Reset", exact: true }).click();
  await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
  await playground.getByRole("button", { name: "Typography", exact: true }).click();
  await expect(page.getByTestId("text-playground-preview")).toContainText("The quick brown fox");
});
test("Responsive typography, RTL alignment, and clamp reset", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-text-sample="' + id + '"]');
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(sample("responsive-size")).toHaveCSS("font-size", "14px");
  await expect(sample("responsive-size")).toHaveCSS("font-weight", "400");
  await expect(sample("responsive-clamp")).toHaveCSS("-webkit-line-clamp", "2");
  await expect(sample("responsive-truncate")).toHaveCSS("white-space", "nowrap");
  await page.setViewportSize({ width: 900, height: 800 });
  await expect(sample("responsive-size")).toHaveCSS("font-size", "20px");
  await expect(sample("responsive-size")).toHaveCSS("font-weight", "700");
  await expect(sample("responsive-size")).toHaveCSS("text-align", "center");
  await expect(sample("responsive-clamp")).toHaveCSS("-webkit-line-clamp", "4");
  await expect(sample("responsive-truncate")).toHaveCSS("white-space", "normal");
  await expect(sample("responsive-truncate")).toHaveCSS("-webkit-line-clamp", "3");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(sample("responsive-clamp")).toHaveCSS("-webkit-line-clamp", "none");
  await expect(sample("responsive-clamp")).toHaveCSS("overflow", "visible");
  await expect(sample("ltr-start")).toHaveCSS("direction", "ltr");
  await expect(sample("ltr-start")).toHaveCSS("text-align", "start");
  await expect(sample("ltr-end")).toHaveCSS("text-align", "end");
  const cards = await page
    .locator(
      "[data-text-sample=ltr-start], [data-text-sample=ltr-end], [data-text-sample=rtl-start], [data-text-sample=rtl-end]",
    )
    .evaluateAll((elements) =>
      elements.map((el) => {
        const rect = el.parentElement!.parentElement!.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
      }),
    );
  expect(cards[0].x).toBeLessThan(cards[1].x);
  expect(cards[0].y).toBe(cards[1].y);
  expect(cards[2].y).toBe(cards[3].y);
  expect(cards[2].y).toBeGreaterThan(cards[0].y);
  await expect(sample("rtl-start")).toHaveCSS("direction", "rtl");
  await expect(sample("rtl-start")).toHaveCSS("text-align", "start");
  await expect(sample("rtl-end")).toHaveCSS("text-align", "end");
  await expect(sample("lineHeight-relaxed")).toHaveCSS("line-height", "28px");
  await expect(sample("letterSpacing-wide")).toHaveCSS("letter-spacing", "0.8px");
});
test("Text default playground and props reference are accessible in both themes", async ({
  page,
}) => {
  await page.addScriptTag({ content: axe.source });
  async function check() {
    for (const selector of ["[data-kx-text-playground]", 'table[aria-label="Text Props"]']) {
      await waitForVisualSettled(page, selector);
      const violations = await page.evaluate(async (selector) => {
        const result = await (window as unknown as { axe: typeof axe }).axe.run(
          document.querySelector(selector)!,
        );
        return result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
      }, selector);
      expect(violations).toEqual([]);
    }
  }
  const inverse = page.locator('[data-text-sample="color-inverse"]');
  const colors = () =>
    inverse.evaluate((el) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const ctx = canvas.getContext("2d")!;
      const rgb = (color: string) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
      };
      return {
        fg: rgb(getComputedStyle(el).color),
        bg: rgb(getComputedStyle(el.parentElement!).backgroundColor),
      };
    });
  const luminance = (rgb: number[]) =>
    rgb
      .map((v) => v / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  await check();
  const light = await colors();
  expect((luminance(light.fg) + 0.05) / (luminance(light.bg) + 0.05)).toBeGreaterThanOrEqual(4.5);
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await check();
  const dark = await colors();
  expect((luminance(dark.bg) + 0.05) / (luminance(dark.fg) + 0.05)).toBeGreaterThanOrEqual(4.5);
});
