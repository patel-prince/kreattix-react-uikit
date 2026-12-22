import { expect, test } from "@playwright/test";
import { alertRoot, openAlertPage } from "./alert-helpers";

test("Alert visual states @visual", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await openAlertPage(page);
  await page.getByLabel("closable").check();
  const root = alertRoot(page);

  await expect(root).toHaveScreenshot("alert-light.png", { animations: "disabled" });

  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await expect(root).toHaveScreenshot("alert-dark.png", { animations: "disabled" });

  await page.getByLabel("Title").focus();
  await page.keyboard.press("Shift+Tab");
  await expect(root.getByRole("button", { name: "Close alert" })).toBeFocused();
  await expect(root).toHaveScreenshot("alert-dark-focus.png", { animations: "disabled" });
});
