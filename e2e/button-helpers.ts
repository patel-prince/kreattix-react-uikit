import { expect, type Page } from "@playwright/test";

export async function openButtonPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Button", exact: true }).click();
  await expect(page.locator("[data-kx-button-variants]")).toBeVisible();
}
