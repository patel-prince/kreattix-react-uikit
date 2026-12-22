import { expect, type Locator, type Page } from "@playwright/test";

export async function openBadgePage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Badge", exact: true }).click();
  await expect(badgeRoot(page)).toBeVisible();
}

export function badgeRoot(page: Page): Locator {
  return page.locator("[data-kx-badge]").filter({ hasText: "Badge" }).first();
}
