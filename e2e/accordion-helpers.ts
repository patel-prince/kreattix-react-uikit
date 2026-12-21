import { expect, type Locator, type Page } from "@playwright/test";

export async function openAccordionPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Accordion", exact: true }).click();
  await expect(page.getByRole("button", { name: "What is @kreattix/react-ui?" })).toBeVisible();
}

export function accordionRoot(page: Page): Locator {
  return page.locator("[data-kx-accordion-trigger]").first().locator("xpath=../../..");
}
