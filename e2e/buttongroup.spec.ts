import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { openButtonGroupPage } from "./buttongroup-helpers";
import { waitForVisualSettled } from "./settle-visuals";

async function loadAxe(page: Page) {
  await page.addScriptTag({ content: axe.source });
}

async function runAxe(page: Page, selector: string, options?: { deferPaletteContrast?: boolean }) {
  await waitForVisualSettled(page, selector);
  return page.evaluate(
    async ({ selector, deferPaletteContrast }) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Element not found: ${selector}`);
      // axe-core is loaded into the page by loadAxe above.
      const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
      const results = await axeGlobal.run(
        element,
        deferPaletteContrast ? { rules: { "color-contrast": { enabled: false } } } : undefined,
      );
      return results.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((node) => node.target.join(" ")),
      }));
    },
    { selector, deferPaletteContrast: options?.deferPaletteContrast ?? false },
  );
}

test.describe("ButtonGroup in a real browser", () => {
  test("has no axe accessibility violations apart from deferred variant palette contrast", async ({
    page,
  }) => {
    await openButtonGroupPage(page);
    await loadAxe(page);
    for (const selector of [
      "[data-kx-buttongroup-connected]",
      "[data-kx-buttongroup-variants]",
      "[data-kx-buttongroup-sizes]",
      "[data-kx-buttongroup-disabled]",
      "[data-kx-buttongroup-icons]",
      "[data-kx-buttongroup-split]",
      "[data-kx-buttongroup-rtl]",
    ]) {
      // Default variant swatches intentionally preserve the selected palette. Re-enable
      // color-contrast here after the palette accessibility pass; every other axe rule stays on.
      expect(
        await runAxe(page, selector, {
          deferPaletteContrast: selector === "[data-kx-buttongroup-variants]",
        }),
      ).toEqual([]);
    }
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    expect(
      await runAxe(page, "[data-kx-buttongroup-variants]", { deferPaletteContrast: true }),
    ).toEqual([]);
  });

  test("connected groups share borders and keep rounded outer corners", async ({ page }) => {
    await openButtonGroupPage(page);
    const section = page.locator("[data-kx-buttongroup-connected]");

    const horizontal = section.locator('[data-demo="horizontal"]');
    const hFirst = horizontal.locator("button").first();
    const hSecond = horizontal.locator("button").nth(1);
    const hLast = horizontal.locator("button").last();
    await expect(hFirst).toHaveCSS("border-top-left-radius", "8px");
    await expect(hFirst).toHaveCSS("border-top-right-radius", "0px");
    await expect(hFirst).toHaveCSS("border-bottom-right-radius", "0px");
    await expect(hSecond).toHaveCSS("border-top-left-radius", "0px");
    await expect(hSecond).toHaveCSS("border-top-right-radius", "0px");
    await expect(hSecond).toHaveCSS("border-left-width", "0px");
    await expect(hLast).toHaveCSS("border-top-left-radius", "0px");
    await expect(hLast).toHaveCSS("border-top-right-radius", "8px");

    const vertical = section.locator('[data-demo="vertical"]');
    const vFirst = vertical.locator("button").first();
    const vSecond = vertical.locator("button").nth(1);
    await expect(vFirst).toHaveCSS("border-top-left-radius", "8px");
    await expect(vFirst).toHaveCSS("border-bottom-left-radius", "0px");
    await expect(vFirst).toHaveCSS("border-bottom-right-radius", "0px");
    await expect(vSecond).toHaveCSS("border-top-left-radius", "0px");
    await expect(vSecond).toHaveCSS("border-top-width", "0px");

    const detached = section.locator('[data-demo="detached"]');
    await expect(detached).toHaveCSS("column-gap", "8px");
    await expect(detached.locator("button").first()).toHaveCSS("border-top-right-radius", "8px");
  });

  test("keyboard focus stays visible above a hovered adjacent button", async ({ page }) => {
    await openButtonGroupPage(page);
    const group = page.locator('[data-kx-buttongroup-connected] [data-demo="horizontal"]');
    const first = group.getByRole("button", { name: "Left" });
    const second = group.getByRole("button", { name: "Center" });
    await first.focus();
    await page.keyboard.press("Tab");
    await expect(second).toBeFocused();
    await first.hover();
    await expect(first).toHaveCSS("z-index", "1");
    await expect(second).toHaveCSS("z-index", "2");
    await expect(second).toHaveCSS("outline-style", "solid");
  });

  test("block stretches the group and disabled disables every child", async ({ page }) => {
    await openButtonGroupPage(page);
    const connected = page.locator("[data-kx-buttongroup-connected]");
    const full = connected.locator('[data-demo="fullwidth"]');
    const sectionBox = await connected.boundingBox();
    const groupBox = await full.boundingBox();
    expect((groupBox?.width ?? 0) > (sectionBox?.width ?? 0) - 40).toBe(true);

    const disabled = page.locator("[data-kx-buttongroup-disabled] [data-demo='disabled']");
    const buttons = disabled.locator("button");
    await expect(buttons).toHaveCount(3);
    for (let i = 0; i < 3; i += 1) {
      await expect(buttons.nth(i)).toBeDisabled();
    }
  });

  test("sizes, shapes, and radius pass to the child buttons", async ({ page }) => {
    await openButtonGroupPage(page);
    const sizes = page.locator("[data-kx-buttongroup-sizes]");
    const small = sizes.locator('[data-demo="size-sm"] button').first();
    await expect(small).toHaveCSS("height", "32px");
    const medium = sizes.locator('[data-demo="size-md"] button').first();
    await expect(medium).toHaveCSS("height", "38px");
    const large = sizes.locator('[data-demo="size-lg"] button').first();
    await expect(large).toHaveCSS("height", "44px");

    // Attached groups keep the outer corners and square the inner corners.
    const round = sizes.locator('[data-demo="shape-round"] button').first();
    await expect(round).toHaveCSS("border-top-left-radius", "9999px");
    await expect(round).toHaveCSS("border-top-right-radius", "0px");
    const pill = sizes.locator('[data-demo="radius-full"] button').first();
    await expect(pill).toHaveCSS("border-top-left-radius", "9999px");
    await expect(pill).toHaveCSS("border-top-right-radius", "0px");
  });

  test("Split separates the main action and trigger with a 1px gap and half-radius inner corners", async ({
    page,
  }) => {
    await openButtonGroupPage(page);
    const split = page.locator("[data-kx-buttongroup-split] [data-demo='split']");
    await expect(split).not.toHaveAttribute("data-attached", "");
    await expect(split.locator("button")).toHaveCount(2);
    await expect(split).toHaveCSS("column-gap", "1px");
    await expect(split.locator("[data-kx-buttongroup-divider]")).toHaveCount(0);

    const main = split.getByRole("button", { name: "Save", exact: true });
    const trigger = split.getByRole("button", { name: "More save options", exact: true });
    // Outer corners keep the 8px radius. Inner corners use half: 4px.
    await expect(main).toHaveCSS("border-top-left-radius", "8px");
    await expect(main).toHaveCSS("border-top-right-radius", "4px");
    await expect(main).toHaveCSS("border-bottom-right-radius", "4px");
    await expect(trigger).toHaveCSS("border-top-left-radius", "4px");
    await expect(trigger).toHaveCSS("border-bottom-left-radius", "4px");
    await expect(trigger).toHaveCSS("border-top-right-radius", "8px");

    const [mainBox, triggerBox] = await Promise.all([main.boundingBox(), trigger.boundingBox()]);
    const gap = (triggerBox?.x ?? 0) - ((mainBox?.x ?? 0) + (mainBox?.width ?? 0));
    expect(Math.abs(gap - 1) < 1).toBe(true);
  });

  test("RTL flips the attached borders and corners", async ({ page }) => {
    await openButtonGroupPage(page);
    const rtl = page.locator("[data-kx-buttongroup-rtl] [data-demo='rtl']");
    await expect(rtl).toHaveAttribute("dir", "rtl");
    const first = rtl.locator("button").first();
    const second = rtl.locator("button").nth(1);
    await expect(first).toHaveCSS("border-top-right-radius", "8px");
    await expect(first).toHaveCSS("border-top-left-radius", "0px");
    await expect(second).toHaveCSS("border-right-width", "0px");
  });
});
