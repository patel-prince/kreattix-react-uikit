import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Container", exact: true }).click();
});

test("Container sizes cap at the documented viewport breakpoints", async ({ page }) => {
  const sizes = ["default", "sm", "md", "lg", "xl", "2xl"];
  const breakpoints = [
    [500, -1, ""],
    [576, 1, "540px"],
    [767, 1, "540px"],
    [768, 2, "768px"],
    [1024, 3, "1024px"],
    [1280, 4, "1280px"],
    [1440, 5, "1440px"],
    [1600, 5, "1440px"],
  ] as const;
  for (const size of ["sm", "md", "lg", "xl", "2xl", "fluid", "full"]) {
    await expect(page.locator('[data-container-sample="' + size + '"]')).toHaveClass(
      new RegExp("size-" + size),
    );
  }
  for (const [width, active, cap] of breakpoints) {
    await page.setViewportSize({ width, height: 800 });
    for (const [index, size] of sizes.entries()) {
      const sample = page.locator('[data-container-sample="' + size + '"]');
      await expect(sample).toHaveCSS("max-width", index <= active ? cap : "none");
    }
    for (const size of ["fluid", "full"]) {
      await expect(page.locator('[data-container-sample="' + size + '"]')).toHaveCSS(
        "max-width",
        "100%",
      );
    }
  }
});

test("Container Box utilities override sizing and spacing defaults without affecting nested containers", async ({
  page,
}) => {
  const sample = (id: string) => page.locator('[data-container-sample="' + id + '"]');
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(sample("default")).toHaveCSS("padding-left", "16px");
  await expect(sample("no-padding")).toHaveCSS("padding-left", "0px");
  await expect(sample("responsive-padding")).toHaveCSS("padding-left", "8px");
  await expect(sample("responsive-max")).toHaveCSS("max-width", "100%");
  await expect(sample("nested")).toHaveCSS("max-width", "none");
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(sample("responsive-padding")).toHaveCSS("padding-left", "32px");
  await expect(sample("responsive-max")).toHaveCSS("max-width", "600px");
  await expect(sample("max-width")).toHaveCSS("max-width", "300px");
  await expect(sample("start")).toHaveCSS("width", "300px");
  await expect(sample("start")).toHaveCSS("margin-left", "0px");
  await expect(sample("start")).toHaveCSS("margin-right", "0px");
  await expect(sample("nested")).toHaveCSS("max-width", "1280px");
  await expect(sample("semantic")).toHaveJSProperty("tagName", "SECTION");
  const center = await sample("max-width").evaluate((node) => {
    const rect = node.getBoundingClientRect();
    const parent = node.parentElement!.getBoundingClientRect();
    return Math.abs((rect.left + rect.right) / 2 - (parent.left + parent.right) / 2);
  });
  expect(center).toBeLessThan(1);
});

test("Container playground produces matching responsive JSX and retains its height", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const section = page.locator("[data-kx-container-playground]");
  const workspace = page.getByTestId("container-playground-workspace");
  const height = (await workspace.boundingBox())!.height;
  await section.getByLabel("size", { exact: true }).selectOption("fluid");
  await expect(page.getByTestId("container-playground-preview")).toHaveCSS("max-width", "100%");
  await section.getByRole("button", { name: "Spacing", exact: true }).click();
  await section.getByLabel("Container breakpoint").selectOption("md");
  await section.getByLabel("px", { exact: true }).selectOption("0");
  await expect(page.getByTestId("container-playground-preview")).toHaveCSS("padding-left", "0px");
  await section.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("container-playground-code");
  await expect(code).toContainText('size="fluid"');
  await expect(code).toContainText("px={{ md: 0 }}");
  await expect(code).toContainText("<Box");
  await expect(code).not.toContainText("Container.Item");
  expect((await workspace.boundingBox())!.height).toBe(height);
  await section.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(code).not.toContainText('size="fluid"');
});

test("Container docs and API table are accessible in both themes", async ({ page }) => {
  await page.addScriptTag({ content: axe.source });
  const table = page.getByRole("table", { name: "Container Props", exact: true });
  await expect(table.getByRole("columnheader")).toHaveCount(4);
  await expect(table.getByRole("row")).toHaveCount(2);
  async function check() {
    for (const selector of [
      "[data-kx-container-playground]",
      "[data-kx-container-sizes]",
      "[data-kx-container-breakpoints]",
      "[data-kx-container-overrides]",
      'table[aria-label="Container Props"]',
    ]) {
      await waitForVisualSettled(page, selector);
      const violations = await page.evaluate(async (selector) => {
        const node = document.querySelector(selector)!;
        const results = await (window as unknown as { axe: typeof axe }).axe.run(node);
        return results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target.join(" ")),
        }));
      }, selector);
      expect(violations, selector).toEqual([]);
    }
  }
  await check();
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await check();
});
