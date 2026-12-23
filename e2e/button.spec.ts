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
    // Light warning color gets a dark foreground for contrast.
    await expect(solidWarning).toHaveCSS("color", "rgb(0, 0, 0)");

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
    await expect(disabled).toHaveAttribute("aria-disabled", "true");
    await expect(disabled).toHaveAttribute("tabindex", "-1");
    await disabled.click({ force: true });
    expect(new URL(page.url()).hash).toBe("");

    const danger = links.getByRole("button", { name: "Delete" });
    await expect(danger).toHaveClass(/color-danger/);
  });
});
