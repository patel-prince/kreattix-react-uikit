import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { openBadgePage } from "./badge-helpers";

async function loadAxe(page: Page) {
  await page.addScriptTag({ content: axe.source });
}

async function runAxe(page: Page, selector: string) {
  return page.evaluate(
    async ({ selector }) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Element not found: ${selector}`);
      // axe-core is loaded into the page by loadAxe above.
      const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
      const results = await axeGlobal.run(element, {
        runOnly: { type: "rule", values: ["color-contrast"] },
      });
      return results.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((node) => node.target.join(" ")),
      }));
    },
    { selector },
  );
}

async function runFullAxe(page: Page, selector: string) {
  return page.evaluate(
    async ({ selector }) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Element not found: ${selector}`);
      // axe-core is loaded into the page by loadAxe above.
      const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
      const results = await axeGlobal.run(element);
      return results.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((node) => node.target.join(" ")),
      }));
    },
    { selector },
  );
}

test.describe("Badge in a real browser", () => {
  test("has no axe accessibility violations", async ({ page }) => {
    await openBadgePage(page);
    await loadAxe(page);
    expect(await runFullAxe(page, "[data-kx-badge-colors]")).toEqual([]);
    expect(await runFullAxe(page, "[data-kx-badge-statuses]")).toEqual([]);
    expect(await runFullAxe(page, "[data-kx-badge-counts]")).toEqual([]);
    expect(await runFullAxe(page, "[data-kx-badge-anchors]")).toEqual([]);
  });

  test("all variants and colors keep contrast in light and dark mode", async ({ page }) => {
    await openBadgePage(page);
    await loadAxe(page);
    expect(await runAxe(page, "[data-kx-badge-colors]")).toEqual([]);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    // Wait for the docs theme background fade to finish before checking contrast.
    await page.waitForTimeout(200);
    expect(await runAxe(page, "[data-kx-badge-colors]")).toEqual([]);
  });

  test("count overlay caps the number and hides zero by default", async ({ page }) => {
    await openBadgePage(page);
    const counts = page.locator("[data-kx-badge-counts]");
    await expect(counts.getByText("5", { exact: true })).toBeVisible();
    await expect(counts.getByText("99+", { exact: true })).toBeVisible();
    await expect(counts.getByText("NEW", { exact: true })).toBeVisible();
    await expect(counts.locator("[data-kx-badge-overlay]")).toHaveCount(6);

    await expect(counts.locator("[data-kx-badge-overlay]").filter({ has: page.locator('[aria-label="Diana Prince"]') }).locator("[data-kx-badge-indicator]")).toHaveCount(0);
    const overlay = counts.locator("[data-kx-badge-overlay]").first();
    const anchor = overlay.locator("[data-kx-badge-anchor]");
    const indicator = overlay.locator("[data-kx-badge-indicator]");
    const anchorBox = await anchor.boundingBox();
    const indicatorBox = await indicator.boundingBox();
    expect(anchorBox).not.toBeNull();
    expect(indicatorBox).not.toBeNull();
    // Top-right indicator is centered on the anchor's top-right corner.
    const centerX = (indicatorBox?.x ?? 0) + (indicatorBox?.width ?? 0) / 2;
    const centerY = (indicatorBox?.y ?? 0) + (indicatorBox?.height ?? 0) / 2;
    expect(Math.abs(centerX - ((anchorBox?.x ?? 0) + (anchorBox?.width ?? 0)))).toBeLessThan(2);
    expect(Math.abs(centerY - (anchorBox?.y ?? 0))).toBeLessThan(2);
  });

  test("anchorOrigin and offset place the indicator", async ({ page }) => {
    await openBadgePage(page);
    const anchors = page.locator("[data-kx-badge-anchors]");
    const bottomLeft = anchors.locator("[data-kx-badge-overlay]").nth(2);
    const indicator = bottomLeft.locator("[data-kx-badge-indicator]");
    await expect(indicator).toHaveClass(/pos-bottom-left/i);
    expect(await indicator.evaluate((el) => el.style.getPropertyValue("--kx-badge-offset-x"))).toBe(
      "6px",
    );
    const anchorBox = await bottomLeft.locator("[data-kx-badge-anchor]").boundingBox();
    const indicatorBox = await indicator.boundingBox();
    const centerX = (indicatorBox?.x ?? 0) + (indicatorBox?.width ?? 0) / 2;
    const centerY = (indicatorBox?.y ?? 0) + (indicatorBox?.height ?? 0) / 2;
    expect(Math.abs(centerX - ((anchorBox?.x ?? 0) + 6))).toBeLessThan(2);
    expect(Math.abs(centerY - ((anchorBox?.y ?? 0) + (anchorBox?.height ?? 0) + 4))).toBeLessThan(
      2,
    );
  });

  test("count change scrolls digits and stops for reduced motion", async ({ page }) => {
    await openBadgePage(page);
    const indicator = page.locator("[data-kx-badge-animate] [data-kx-badge-indicator]");
    await expect(indicator).toHaveText("5");

    const readAfterAdd = () =>
      page.evaluate(
        () =>
          new Promise<{
            units: number;
            inlineTransition: string;
            duration: string;
            animations: number;
          }>((resolve) => {
            const root = document.querySelector("[data-kx-badge-animate]") as HTMLElement;
            const button = [...root.querySelectorAll("button")].find(
              (el) => el.textContent?.trim() === "Add 1",
            ) as HTMLButtonElement;
            button.click();
            const start = performance.now();
            const check = () => {
              const column = root.querySelector("[data-kx-badge-scroll]") as HTMLElement;
              const result = {
                units: column.children.length,
                inlineTransition: column.style.transition,
                duration: getComputedStyle(column).transitionDuration,
                animations: column.getAnimations().length,
              };
              if (result.units > 1 || performance.now() - start > 150) resolve(result);
              else requestAnimationFrame(check);
            };
            requestAnimationFrame(check);
          }),
      );

    const normal = await readAfterAdd();
    expect(normal.units).toBe(2);
    expect(normal.inlineTransition).toBe("");
    expect(normal.duration).toBe("0.2s");
    expect(normal.animations).toBeGreaterThan(0);
    await expect(indicator).toHaveText("6");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await openBadgePage(page);
    const reduced = await readAfterAdd();
    expect(reduced.units).toBe(2);
    expect(reduced.duration).toBe("0s");
    expect(reduced.animations).toBe(0);
    await expect(indicator).toHaveText("6");
  });

  test("processing status stops its animation for reduced motion", async ({ page }) => {
    await openBadgePage(page);
    const processing = page
      .locator("[data-kx-badge-status-root]")
      .filter({ hasText: "Primary" })
      .locator("[data-kx-badge-status]");
    const normal = await processing.evaluate((el) => getComputedStyle(el, "::after").animationName);
    expect(normal).not.toBe("none");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await openBadgePage(page);
    const reduced = await processing.evaluate(
      (el) => getComputedStyle(el, "::after").animationName,
    );
    expect(reduced).toBe("none");
  });

  test("renders each semantic status color and the standalone dot variant", async ({ page }) => {
    await openBadgePage(page);
    const statuses = page.locator("[data-kx-badge-statuses]");
    const roots = statuses.locator("[data-kx-badge-status-root]");
    await expect(roots).toHaveCount(12);
    for (const color of ["primary", "success", "warning", "danger", "info", "neutral"]) {
      const dot = statuses.locator("[data-kx-badge-status]").filter({ hasNotText: /./ });
      await expect(dot.and(statuses.locator('[class*="color-' + color + '"]'))).toHaveCount(2);
    }
    const standalone = statuses.locator('[data-kx-badge-status-root][class*="variant-dot"]');
    await expect(standalone).toHaveCount(6);
    await expect(standalone.first()).toBeVisible();
    await expect(standalone.first().locator("[data-kx-badge-status]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});
