import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { openButtonPage } from "./button-helpers";

async function loadAxe(page: Page) {
  await page.addScriptTag({ content: axe.source });
}

async function runAxe(
  page: Page,
  selector: string,
  options?: { contrastOnly?: boolean },
) {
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

test.describe("Button in a real browser", () => {
  test("has no axe accessibility violations", async ({ page }) => {
    await openButtonPage(page);
    await loadAxe(page);
    for (const selector of [
      "[data-kx-button-variants]",
      "[data-kx-button-presets]",
      "[data-kx-button-extras]",
      "[data-kx-button-sizes]",
      "[data-kx-button-loading]",
      "[data-kx-button-links]",
    ]) {
      expect(await runAxe(page, selector)).toEqual([]);
    }
  });

  test("variants and colors keep contrast in light and dark mode", async ({ page }) => {
    await openButtonPage(page);
    await loadAxe(page);
    expect(await runAxe(page, "[data-kx-button-variants]", { contrastOnly: true })).toEqual([]);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    // Wait for the docs theme background fade to finish before checking contrast.
    await page.waitForTimeout(200);
    expect(await runAxe(page, "[data-kx-button-variants]", { contrastOnly: true })).toEqual([]);
  });

  test("renders every variant and color with matching styles", async ({ page }) => {
    await openButtonPage(page);
    const variants = page.locator("[data-kx-button-variants]");
    const buttons = variants.locator("button");
    await expect(buttons).toHaveCount(36);

    const solidWarning = buttons.filter({ hasText: /^warning$/ }).first();
    await expect(solidWarning).toHaveClass(/variant-solid/);
    await expect(solidWarning).toHaveClass(/color-warning/);
    // The docs opt into automatic readable text on solid buttons.
    await expect(solidWarning).toHaveCSS("color", "rgb(0, 0, 0)");

    const solidSuccess = buttons.filter({ hasText: /^success$/ }).first();
    await expect(solidSuccess).toHaveClass(/variant-solid/);
    await expect(solidSuccess).toHaveClass(/color-success/);
    await expect(solidSuccess).toHaveCSS("color", "rgb(0, 0, 0)");

    for (const solid of [solidSuccess, solidWarning]) {
      const ratio = await solid.evaluate((el) => {
        const style = getComputedStyle(el);
        const parse = (value: string) =>
          (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
        const lin = (c: number) => {
          const v = c / 255;
          return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        };
        const lum = (rgb: number[]) =>
          0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
        const fg = lum(parse(style.color));
        const bg = lum(parse(style.backgroundColor));
        return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
      });
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    }

    const outlinePrimary = variants.locator(
      'button[class*="variant-outline"][class*="color-primary"]',
    );
    await expect(outlinePrimary).toHaveCount(1);
    await expect(outlinePrimary).toHaveCSS("border-top-style", "solid");

    const dashedSuccess = variants.locator(
      'button[class*="variant-dashed"][class*="color-success"]',
    );
    await expect(dashedSuccess).toHaveCSS("border-top-style", "dashed");

    const softDanger = variants.locator('button[class*="variant-soft"][class*="color-danger"]');
    await expect(softDanger).toHaveCSS("border-top-width", "1px");

    const linkInfo = variants.locator('button[class*="variant-link"][class*="color-info"]');
    await expect(linkInfo).toHaveCSS("text-decoration-line", "none");
  });

  test("textColor forces light or dark text on solid buttons", async ({ page }) => {
    await openButtonPage(page);
    const section = page.locator("[data-kx-button-text-color]");
    await expect(section.locator("[data-demo='auto']")).toHaveCSS("color", "rgb(0, 0, 0)");
    await expect(section.locator("[data-demo='light']")).toHaveCSS("color", "rgb(255, 255, 255)");
    await expect(section.locator("[data-demo='dark']")).toHaveCSS("color", "rgb(0, 0, 0)");
    const inlineOn = await section
      .locator("[data-demo='outline']")
      .evaluate((el) => (el as HTMLElement).style.getPropertyValue("--kx-btn-on"));
    expect(inlineOn).toBe("");
  });

  test("preset colors keep contrast in light and dark mode", async ({ page }) => {
    await openButtonPage(page);
    await loadAxe(page);
    expect(await runAxe(page, "[data-kx-button-presets]", { contrastOnly: true })).toEqual([]);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await page.waitForTimeout(200);
    expect(await runAxe(page, "[data-kx-button-presets]", { contrastOnly: true })).toEqual([]);
  });

  test("renders every preset color in solid, outline and soft variants", async ({ page }) => {
    await openButtonPage(page);
    const presets = page.locator("[data-kx-button-presets]");
    await expect(presets.locator("button")).toHaveCount(63);
    const solidBlue = presets.locator('button[class*="variant-solid"][class*="color-blue"]');
    await expect(solidBlue).toHaveCSS("background-color", "rgb(59, 130, 246)");
    const solidYellow = presets.getByRole("button", { name: "yellow", exact: true }).first();
    await expect(solidYellow).toHaveCSS("color", "rgb(0, 0, 0)");
    const softGold = presets.locator('button[class*="variant-soft"][class*="color-gold"]');
    await expect(softGold).toHaveCount(1);
  });

  test("block alias, Chinese spacing, and ripple work", async ({ page }) => {
    await openButtonPage(page);
    const section = page.locator("[data-kx-button-extras]");
    const block = section.locator("[data-demo='block']");
    const sectionBox = await section.boundingBox();
    const blockBox = await block.boundingBox();
    expect((blockBox?.width ?? 0) > (sectionBox?.width ?? 0) - 32).toBe(true);

    const textOf = (demo: string) =>
      section.locator(`[data-demo='${demo}']`).evaluate((el) => el.textContent);
    expect(await textOf("cjk-default")).toBe("提 交");
    expect(await textOf("cjk-off")).toBe("提交");
    expect(await textOf("cjk-link")).toBe("提交");
    expect(await textOf("cjk-long")).toBe("保存草稿");

    const rippleButton = section.locator("[data-demo='ripple']");
    await rippleButton.click();
    await expect(rippleButton.locator('[class*="ripple"]')).toHaveCount(1);
    await expect(rippleButton.locator('[class*="ripple"]')).toHaveCount(0, { timeout: 2000 });

    const noRipple = section.locator("[data-demo='ripple-off']");
    await noRipple.click();
    await expect(noRipple.locator('[class*="ripple"]')).toHaveCount(0);
  });

  test("sizes, circle shapes, and full width apply the matching CSS", async ({ page }) => {
    await openButtonPage(page);
    const sizes = page.locator("[data-kx-button-sizes]");
    const circles = sizes.locator('button[class*="shape-circle"]');
    await expect(circles).toHaveCount(3);
    for (const [index, edge] of [32, 38, 44].entries()) {
      const box = await circles.nth(index).boundingBox();
      expect(box?.width).toBe(edge);
      expect(box?.height).toBe(edge);
    }
    const round = sizes.getByRole("button", { name: "Round", exact: true });
    await expect(round).toHaveCSS("border-radius", "9999px");

    const loading = page.locator("[data-kx-button-loading]");
    const fullWidth = loading.getByRole("button", { name: "Full width button" });
    const sectionBox = await loading.boundingBox();
    const buttonBox = await fullWidth.boundingBox();
    expect((buttonBox?.width ?? 0) > (sectionBox?.width ?? 0) - 32).toBe(true);
  });

  test("delayed loading disables at once and shows the spinner later", async ({ page }) => {
    await openButtonPage(page);
    const button = page.locator("[data-kx-button-delay]");
    await button.click();
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveText("Load with delay");

    await expect(button).toHaveText("Saving", { timeout: 1500 });
    await expect(button.locator("svg")).toBeVisible();

    await expect(button).toBeEnabled({ timeout: 2500 });
    await expect(button).toHaveText("Load with delay");
  });

  test("links keep button styles and disabled links do not navigate", async ({ page }) => {
    await openButtonPage(page);
    const links = page.locator("[data-kx-button-links]");
    const anchors = links.locator("a");
    await expect(anchors).toHaveCount(4);

    const external = links.getByRole("link", { name: "External link" });
    await expect(external).toHaveAttribute("href", "https://ant.design");
    await expect(external).toHaveAttribute("target", "_blank");
    await expect(external).toHaveAttribute("rel", "noopener noreferrer");

    const disabled = links.getByRole("link", { name: "Disabled link" });
    expect(await disabled.getAttribute("href")).toBeNull();
    await expect(disabled).toHaveAttribute("aria-disabled", "true");
    await expect(disabled).toHaveAttribute("tabindex", "-1");
    await disabled.click({ force: true });
    expect(new URL(page.url()).hash).toBe("");

    const danger = links.getByRole("button", { name: "Delete" });
    await expect(danger).toHaveClass(/color-danger/);
  });
  test("keyboard submission, responsive labels and RTL icon placement", async ({ page }) => {
    await openButtonPage(page);
    const section = page.locator("[data-kx-button-interactions]");
    const regular = section.locator("[data-demo=form-action]");
    const submit = section.locator("[data-demo=form-submit]");
    await regular.focus();
    await page.keyboard.press("Enter");
    await expect(section.getByRole("status")).toHaveText("Submissions: 0");
    await submit.focus();
    await page.keyboard.press("Enter");
    await expect(section.getByRole("status")).toHaveText("Submissions: 1");
    await page.keyboard.press("Space");
    await expect(section.getByRole("status")).toHaveText("Submissions: 2");
    await expect(section.locator("[data-demo=form-disabled]")).toBeDisabled();
    const label = section.locator("[data-demo=narrow-label]");
    const bounds = await label.evaluate((el) => ({ width: el.clientWidth, scrollWidth: el.scrollWidth, height: el.clientHeight, scrollHeight: el.scrollHeight }));
    expect(bounds.width).toBeLessThanOrEqual(160);
    expect(bounds.scrollWidth).toBeLessThanOrEqual(bounds.width);
    expect(bounds.scrollHeight).toBeLessThanOrEqual(bounds.height);
    expect(bounds.height).toBeGreaterThan(38);
    const rtl = await section.locator("[data-demo=rtl-icon]").evaluate((el) => {
      const icon = el.querySelector("svg")!.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      return icon.left + icon.width / 2 > box.left + box.width / 2;
    });
    expect(rtl).toBe(true);
  });
});
