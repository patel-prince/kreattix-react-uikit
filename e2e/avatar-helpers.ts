import { expect, type Locator, type Page } from "@playwright/test";

export async function openAvatarPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Avatar", exact: true }).click();
  await expect(avatarRoot(page)).toBeVisible();
}

export function avatarRoot(page: Page): Locator {
  return page.locator("[data-kx-avatar]").filter({ hasText: "JD" }).first();
}
