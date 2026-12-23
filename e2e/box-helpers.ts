import { expect, type Locator, type Page } from "@playwright/test";

export async function openBoxPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Box", exact: true }).click();
  await expect(boxRoot(page)).toBeVisible();
}

export function boxRoot(page: Page): Locator {
  return page.locator("[data-kx-box]").filter({ hasText: "Box Content" }).first();
}
