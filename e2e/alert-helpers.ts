import { expect, type Locator, type Page } from "@playwright/test";

export async function openAlertPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Alert", exact: true }).click();
  await expect(alertRoot(page)).toContainText("Heads up!");
}

export function alertRoot(page: Page): Locator {
  return page.locator("[data-kx-alert]").filter({ hasText: "Your changes have been saved." });
}
