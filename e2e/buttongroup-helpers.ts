import { expect, type Page } from "@playwright/test";

export async function openButtonGroupPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "ButtonGroup", exact: true }).click();
  await expect(page.locator("[data-kx-buttongroup-connected]")).toBeVisible();
}
