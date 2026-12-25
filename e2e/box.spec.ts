import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { openBoxPage } from "./box-helpers";

async function loadAxe(page: Page) {
  await page.addScriptTag({ content: axe.source });
}

async function runAxe(page: Page, selector: string, options?: { contrastOnly?: boolean }) {
  return page.evaluate(
    async ({ selector, contrastOnly }) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Element not found: ${selector}`);
      // axe-core is loaded into the page by loadAxe above.
      const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
      const results = await axeGlobal.run(
        element,
        contrastOnly ? { runOnly: { type: "rule", values: ["color-contrast"] } } : undefined,
      );
      return results.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((node) => node.target.join(" ")),
      }));
    },
    { selector, contrastOnly: options?.contrastOnly ?? false },
  );
}

test.describe("Box in a real browser", () => {
  test("has no axe accessibility violations", async ({ page }) => {
    await openBoxPage(page);
    await loadAxe(page);
    for (const selector of [
      "[data-kx-box-spacing]",
      "[data-kx-box-surfaces]",
      "[data-kx-box-borders]",
      "[data-kx-box-sizes]",
      "[data-kx-box-display]",
      "[data-kx-box-position]",
      "[data-kx-box-as]",
      "[data-kx-box-a11y]",
    ]) {
      expect(await runAxe(page, selector)).toEqual([]);
    }
  });

  test("surfaces and text tokens keep contrast in light and dark mode", async ({ page }) => {
    await openBoxPage(page);
    await loadAxe(page);
    expect(await runAxe(page, "[data-kx-box-surfaces]", { contrastOnly: true })).toEqual([]);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    // Wait for the docs theme background fade to finish before checking contrast.
    await page.waitForTimeout(200);
    expect(await runAxe(page, "[data-kx-box-surfaces]", { contrastOnly: true })).toEqual([]);
  });

  test("spacing tokens set padding and margin, including responsive values", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openBoxPage(page);
    const p4 = page.getByTestId("box-base-padding");
    await expect(p4).toHaveCSS("padding-top", "16px");
    await expect(p4).toHaveCSS("padding-left", "16px");
    const combined = page.getByTestId("box-combined-static");
    await expect(combined).toHaveCSS("padding-left", "24px");
    await expect(combined).toHaveCSS("padding-top", "4px");
    await expect(combined).toHaveCSS("padding-bottom", "16px");

    const responsive = page.getByTestId("box-responsive-padding");
    await expect(responsive).toHaveCSS("padding-left", "40px");
    await expect(responsive).toHaveCSS("padding-top", "40px");
  });

  test("border sides, colors, styles, and RTL logical borders apply", async ({ page }) => {
    await openBoxPage(page);
    const borders = page.locator("[data-kx-box-borders]");

    const primary = borders.locator("> [data-kx-box]").filter({ hasText: "Primary border" });
    await expect(primary).toHaveCSS("border-top-width", "1px");
    await expect(primary).toHaveCSS("border-top-style", "solid");
    await expect(primary).toHaveCSS("border-top-color", "rgb(99, 102, 241)");

    const dashed = borders.locator("> [data-kx-box]").filter({ hasText: "Dashed border" });
    await expect(dashed).toHaveCSS("border-top-style", "dashed");
    await expect(dashed).toHaveCSS("border-top-color", "rgb(34, 197, 94)");

    const dotted = borders.locator("> [data-kx-box]").filter({ hasText: "Dotted border" });
    await expect(dotted).toHaveCSS("border-top-style", "dotted");

    const ltrStart = borders.locator("> [data-kx-box]").filter({ hasText: "borderStart LTR" });
    await expect(ltrStart).toHaveCSS("border-left-width", "1px");
    await expect(ltrStart).toHaveCSS("border-right-width", "0px");

    const rtlStart = borders.locator("> [data-kx-box]").filter({ hasText: "borderStart RTL" });
    await expect(rtlStart).toHaveCSS("border-right-width", "1px");
    await expect(rtlStart).toHaveCSS("border-left-width", "0px");
  });

  test("sizes, overflow, and display apply the matching CSS", async ({ page }) => {
    await openBoxPage(page);
    const sizes = page.locator("[data-kx-box-sizes]");
    const fixed = sizes.locator("> [data-kx-box]").filter({ hasText: "w=100 h=48" });
    const box = await fixed.boundingBox();
    expect(box?.width).toBe(100);
    expect(box?.height).toBe(48);

    const display = page.locator("[data-kx-box-display]");
    const inlineBlock = display
      .locator("[data-kx-box]")
      .filter({ hasText: /^inline-block$/ })
      .first();
    await expect(inlineBlock).toHaveCSS("display", "inline-block");
    const grid = display.locator("[data-kx-box]").filter({ hasText: "grid cell" }).first();
    await expect(grid).toHaveCSS("display", "grid");
    const centered = display.locator("[data-kx-box]").filter({ hasText: "Center text" });
    await expect(centered).toHaveCSS("text-align", "center");
    const pointer = display.locator("[data-kx-box]").filter({ hasText: /^Pointer cursor$/ });
    await expect(pointer).toHaveCSS("cursor", "pointer");
  });

  test("position, inset, and z-index place boxes", async ({ page }) => {
    await openBoxPage(page);
    const position = page.locator("[data-kx-box-position]");
    const relative = position.locator("> [data-kx-box]").first();
    // Absolute children sit inside the container border, so compare with its padding box.
    const origin = await relative.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { x: rect.x + el.clientLeft, y: rect.y + el.clientTop };
    });
    const topLeft = relative.locator("[data-kx-box]").filter({ hasText: "top / left" });
    const topLeftBox = await topLeft.boundingBox();
    expect(Math.abs((topLeftBox?.x ?? 0) - origin.x)).toBeLessThan(1);
    expect(Math.abs((topLeftBox?.y ?? 0) - origin.y)).toBeLessThan(1);

    const insetContainer = position.locator("> [data-kx-box]").nth(1);
    const innerSize = await insetContainer.evaluate((el) => ({
      width: el.clientWidth,
      height: el.clientHeight,
    }));
    const insetBox = await insetContainer
      .locator("[data-kx-box]")
      .filter({ hasText: "inset 0 + zIndex 10" })
      .boundingBox();
    expect(Math.abs((insetBox?.width ?? 0) - innerSize.width)).toBeLessThan(1);
    expect(Math.abs((insetBox?.height ?? 0) - innerSize.height)).toBeLessThan(1);
    const zIndex = await insetContainer
      .locator("[data-kx-box]")
      .filter({ hasText: "inset 0 + zIndex 10" })
      .evaluate((el) => getComputedStyle(el).zIndex);
    expect(zIndex).toBe("10");
  });

  test("polymorphic as and asChild render the right element", async ({ page }) => {
    await openBoxPage(page);
    const section = page.locator("[data-kx-box-as] > [data-kx-box]").first();
    expect(await section.evaluate((el) => el.tagName)).toBe("SECTION");
    const link = page.locator("[data-kx-box-as] a");
    await expect(link).toHaveAttribute("href", "#box");
    await expect(link).toHaveAttribute("data-kx-box");
    await expect(link).toHaveText("asChild link");
    const classNames = await link.getAttribute("class");
    expect(classNames).toContain("bg-primary-subtle");
  });

  test("visuallyHidden keeps text for screen readers but hides it on screen", async ({ page }) => {
    await openBoxPage(page);
    const hidden = page
      .locator("[data-kx-box-a11y] [data-kx-box]")
      .filter({ hasText: "Extra text for screen readers" });
    await expect(hidden).toHaveCount(1);
    const box = await hidden.boundingBox();
    expect(box?.width).toBeLessThanOrEqual(1);
    expect(box?.height).toBeLessThanOrEqual(1);
    const overflow = await hidden.evaluate((el) => getComputedStyle(el).overflow);
    expect(overflow).toBe("hidden");
  });

  test("mixed responsive spacing preserves shorthand below a supplied breakpoint", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 550, height: 900 });
    await openBoxPage(page);
    const mixed = page.getByTestId("box-mixed-padding");
    const side = page.getByTestId("box-mixed-side");
    await expect(mixed).toHaveCSS("padding-left", "16px");
    await expect(side).toHaveCSS("padding-top", "16px");
    await page.setViewportSize({ width: 1000, height: 900 });
    await expect(mixed).toHaveCSS("padding-left", "8px");
    await expect(mixed).toHaveCSS("padding-top", "16px");
    await expect(side).toHaveCSS("padding-top", "4px");
    await expect(side).toHaveCSS("padding-left", "16px");
  });

  test("logical spacing, responsive sizing, named z-index and border widths apply", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 550, height: 900 });
    await openBoxPage(page);
    const logical = page.getByTestId("box-logical-spacing");
    await expect(logical).toHaveCSS("padding-right", "16px");
    await expect(logical).toHaveCSS("padding-left", "8px");
    await expect(logical).toHaveCSS("margin-right", "12px");
    await expect(logical).toHaveCSS("margin-left", "4px");
    await expect(logical).toHaveCSS("border-radius", "4px");
    const layout = page.getByTestId("box-responsive-layout");
    await expect(layout).toHaveCSS("display", "block");
    await expect(layout).toHaveCSS("width", "100px");
    await expect(layout).toHaveCSS("height", "48px");
    await page.setViewportSize({ width: 1100, height: 900 });
    await expect(layout).toHaveCSS("display", "inline-grid");
    await expect(layout).toHaveCSS("width", "200px");
    await expect(layout).toHaveCSS("height", "64px");
    await expect(page.getByTestId("box-named-z")).toHaveCSS("z-index", "100");
    await expect(page.getByTestId("box-medium-border")).toHaveCSS("border-top-width", "2px");
    await expect(page.getByTestId("box-thick-border")).toHaveCSS("border-top-width", "4px");
    await expect(page.getByTestId("box-thick-border")).toHaveCSS("border-bottom-width", "0px");
  });

  test("documents all 18 spacing props and demonstrates auto margin", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openBoxPage(page);
    await expect(page.locator("[data-spacing-prop]")).toHaveCount(18);
    for (const prop of [
      "p",
      "px",
      "py",
      "pt",
      "pr",
      "pb",
      "pl",
      "ps",
      "pe",
      "m",
      "mx",
      "my",
      "mt",
      "mr",
      "mb",
      "ml",
      "ms",
      "me",
    ]) {
      await expect(page.locator(`[data-spacing-prop="${prop}"]`)).toHaveCount(1);
    }
    const centered = page.getByTestId("box-auto-margin");
    const margins = await centered.evaluate((element) => {
      const css = getComputedStyle(element);
      return [parseFloat(css.marginLeft), parseFloat(css.marginRight)];
    });
    expect(margins[0]).toBeGreaterThan(0);
    expect(margins[0]).toBe(margins[1]);
  });
});
