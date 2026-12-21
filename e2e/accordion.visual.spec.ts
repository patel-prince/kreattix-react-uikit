import { expect, test } from "@playwright/test";
import { accordionRoot, openAccordionPage } from "./accordion-helpers";

test("Accordion visual states @visual", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await openAccordionPage(page);
  const root = accordionRoot(page);

  await expect(root).toHaveScreenshot("accordion-light.png", { animations: "disabled" });

  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await expect(root).toHaveScreenshot("accordion-dark.png", { animations: "disabled" });

  const first = page.getByRole("button", { name: "What is @kreattix/react-ui?" });
  await first.focus();
  await page.keyboard.press("ArrowDown");
  await expect(root).toHaveScreenshot("accordion-dark-focus.png", { animations: "disabled" });
});
