import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { openAvatarPage } from "./avatar-helpers";

async function runAxe(page: Page, selector: string) {
  await page.addScriptTag({ content: axe.source });
  return page.evaluate(
    async ({ selector }) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Element not found: ${selector}`);
      // axe-core is loaded into the page by addScriptTag above.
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

test.describe("Avatar in a real browser", () => {
  test("has no axe accessibility violations", async ({ page }) => {
    await openAvatarPage(page);
    const violations = await runAxe(page, "[data-kx-avatar]");
    expect(violations).toEqual([]);
    const groupViolations = await runAxe(page, "[data-kx-avatar-group]");
    expect(groupViolations).toEqual([]);
  });

  test("colored avatars keep contrast in light and dark mode", async ({ page }) => {
    await openAvatarPage(page);
    const violations = await runAxe(page, "[data-kx-avatar-colors]");
    expect(violations).toEqual([]);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    const darkViolations = await runAxe(page, "[data-kx-avatar-colors]");
    expect(darkViolations).toEqual([]);
  });

  test("numeric and responsive sizes set the avatar box size", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openAvatarPage(page);
    const section = page
      .locator("section")
      .filter({ hasText: "numeric and responsive sizes" });
    const numeric = section.locator("[data-kx-avatar]").nth(1);
    const box = await numeric.boundingBox();
    expect(box?.width).toBe(56);
    expect(box?.height).toBe(56);

    const responsive = section.locator("[data-kx-avatar]").nth(2);
    const responsiveBox = await responsive.boundingBox();
    expect(responsiveBox?.width).toBe(72);
  });

  test("a missing image shows the fallback and onError false keeps the image", async ({ page }) => {
    await openAvatarPage(page);
    await expect(page.locator("[data-kx-avatar]").filter({ hasText: "BP" })).toBeVisible();
    const kept = page.locator('[data-kx-avatar] img[aria-hidden="true"]');
    await expect(kept).toHaveCount(1);
  });

  test("group overflow supports max objects and custom content", async ({ page }) => {
    await openAvatarPage(page);
    await expect(page.locator("[data-kx-avatar-group]").first().getByText("+2")).toBeVisible();
    await expect(page.getByText("+2 more")).toBeVisible();
  });

  test("group spacing changes the overlap", async ({ page }) => {
    await openAvatarPage(page);
    const group = page.locator("[data-kx-avatar-group]").nth(1);
    const spacing = await group.evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--kx-avatar-group-spacing").trim(),
    );
    expect(spacing).toBe("-12px");
  });
});
