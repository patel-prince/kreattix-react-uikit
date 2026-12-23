import { expect, type Page } from "@playwright/test";

export async function openCardPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Card", exact: true }).click();
  await expect(page.locator("[data-kx-card-playground]")).toBeVisible();
}
