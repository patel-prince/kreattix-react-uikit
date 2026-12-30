import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

test("Icon Guidelines is a header route, with normal sidebar scrolling and browser navigation", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.goto("/");
  const nav = page.getByRole("navigation");
  await expect(nav).not.toHaveCSS("position", "sticky");
  await expect(nav.getByRole("button", { name: "Icon Guidelines" })).toHaveCount(0);
  await nav.getByRole("button", { name: "Label", exact: true }).click();
  await expect(page).toHaveURL(/\/label$/);
  await expect(page.getByRole("table", { name: "Label Props" })).toBeVisible();
  await page.reload();
  await expect(nav.getByRole("button", { name: "Label", exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );
  const header = page.getByRole("banner");
  const names = await header.getByRole("button").allTextContents();
  expect(names).toEqual(["Theme Settings", "Icons", "Icon Guidelines", "Dark Mode"]);
  await header.getByRole("button", { name: "Icon Guidelines" }).click();
  await expect(page).toHaveURL(/\/icon-guidelines$/);
  await expect(page.getByRole("heading", { name: "Icon Guidelines", exact: true })).toBeVisible();
  await expect(nav).toHaveCount(0);
  await page.goBack();
  await expect(page).toHaveURL(/\/label$/);
  await expect(page.getByRole("table", { name: "Label Props" })).toBeVisible();
  await page.goForward();
  await expect(page.getByRole("heading", { name: "Icon Guidelines", exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator("[data-icon-guidelines]")).toBeVisible();
  await page.getByRole("link", { name: "Back to components" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(nav).toBeVisible();
});

test("Icon Guidelines contains grid rules, twenty-one visual pairs and fits mobile", async ({
  page,
}) => {
  await page.goto("/icon-guidelines");
  const main = page.locator("[data-icon-guidelines]");
  await expect(main.getByText("24 × 24 viewBox", { exact: true })).toBeVisible();
  await expect(main.locator('[data-rule-example="do"]')).toHaveCount(21);
  await expect(main.locator('[data-rule-example="dont"]')).toHaveCount(21);
  await expect(main.getByText(/Compact 1[.]5, default 2, spacious 3/)).toBeVisible();
  await expect(main.getByRole("heading", { name: "09 / Horizontal keyline" })).toBeVisible();
  await expect(main.getByRole("heading", { name: "10 / Vertical keyline" })).toBeVisible();
  await expect(main.getByRole("heading", { name: "Style families", exact: true })).toBeVisible();
  await expect(main.getByRole("heading", { name: "Filled", exact: true })).toBeVisible();
  await expect(
    main.getByRole("heading", { name: "Filled / Rounded corners", exact: true }),
  ).toBeVisible();
  await expect(main.getByRole("heading", { name: "Duotone", exact: true })).toBeVisible();
  await expect(main.locator("[data-stroke-width-example] svg")).toHaveCount(5);
  await expect(main.getByText("1.5 (default)", { exact: true })).toBeVisible();
  const strokeRow = main
    .getByRole("table", { name: "Icon props contract" })
    .getByRole("row")
    .filter({ hasText: "strokeWidth" });
  await expect(strokeRow.getByRole("cell", { name: "1.5", exact: true })).toBeVisible();
  await expect(main.getByText("19.5 x 15.5 painted", { exact: true })).toBeVisible();
  await expect(main.getByText("15.5 x 19.5 painted", { exact: true })).toBeVisible();
  await expect(
    main.getByRole("table", { name: "Icon naming conventions" }).getByRole("row"),
  ).toHaveCount(7);
  await expect(main.locator("[data-named-variant-examples] svg")).toHaveCount(6);
  await expect(main.locator("[data-duotone-colors] svg")).toHaveCount(5);
  await expect(main.locator("[data-keyline-spec] svg")).toHaveCount(4);
  await expect(
    main.getByRole("table", { name: "Icon props contract" }).getByRole("row"),
  ).toHaveCount(9);
  await expect(main.locator("[data-rtl-guides] svg")).toHaveCount(4);
  await expect(
    main.getByRole("table", { name: "Icon quality gates" }).getByRole("row"),
  ).toHaveCount(7);
  const duotoneColors = await main
    .locator("[data-duotone-colors] svg circle")
    .evaluateAll((nodes) =>
      nodes.map((node) => {
        const css = getComputedStyle(node);
        return {
          stroke: css.stroke,
          fill: css.fill,
          opacity: css.fillOpacity,
          strokeOpacity: css.strokeOpacity,
        };
      }),
    );
  for (const color of duotoneColors) {
    expect(color.fill).toBe(color.stroke);
    expect(Number(color.opacity)).toBeCloseTo(0.16);
    expect(Number(color.strokeOpacity)).toBe(1);
  }
  await expect(main.getByRole("heading", { name: "Implementation Do's and Don'ts" })).toBeVisible();
  await expect(main.getByRole("heading", { name: "Before accepting an icon" })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await expect(main.getByRole("heading", { name: "Icon Guidelines", exact: true })).toBeVisible();
});

test("Icon Guidelines is accessible in light and dark themes", async ({ page }) => {
  await page.goto("/icon-guidelines");
  await page.addScriptTag({ content: axe.source });
  for (const theme of ["light", "dark"]) {
    if (theme === "dark")
      await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await waitForVisualSettled(page, "[data-icon-guidelines]");
    const violations = await page.evaluate(async () => {
      const result = await (window as unknown as { axe: typeof axe }).axe.run(
        document.querySelector("[data-icon-guidelines]")!,
      );
      return result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
    });
    expect(violations).toEqual([]);
  }
});
