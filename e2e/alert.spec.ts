import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { alertRoot, openAlertPage } from "./alert-helpers";

async function loadAxe(page: Page) {
  await page.addScriptTag({ content: axe.source });
}

async function runAxe(page: Page, runOnly?: string[]) {
  return page.evaluate(
    async ({ runOnly }) => {
      const element = document.querySelector("[data-kx-alert]");
      if (!element) throw new Error("Alert root not found");
      // axe-core is loaded into the page by loadAxe above.
      const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
      const results = await axeGlobal.run(element, {
        runOnly: runOnly ? { type: "rule", values: runOnly } : undefined,
      });
      return results.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((node) => node.target.join(" ")),
      }));
    },
    { runOnly },
  );
}

test.describe("Alert in a real browser", () => {
  test("Enter and Space activate the close button and focus moves to Show alert", async ({ page }) => {
    await openAlertPage(page);
    await page.getByLabel("closable").check();
    const root = alertRoot(page);

    await root.getByRole("button", { name: "Close alert" }).focus();
    await page.keyboard.press("Enter");
    await expect(root).toHaveCount(0);
    const showAlert = page.getByRole("button", { name: "Show alert" });
    await expect(showAlert).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(root).toBeVisible();
    await root.getByRole("button", { name: "Close alert" }).focus();
    await page.keyboard.press("Space");
    await expect(root).toHaveCount(0);
  });

  test("closeLabel changes the close button name", async ({ page }) => {
    await openAlertPage(page);
    await page.getByLabel("closable").check();
    await page.getByLabel("Close label").fill("Dismiss");
    const close = alertRoot(page).getByRole("button", { name: "Dismiss" });
    await expect(close).toBeVisible();
    await close.click();
    await expect(alertRoot(page)).toHaveCount(0);
  });

  test("turns off close button motion when the user asks for reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openAlertPage(page);
    await page.getByLabel("closable").check();
    const close = alertRoot(page).getByRole("button", { name: "Close alert" });
    const duration = await close.evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(duration).toBe("0s");
  });

  test("autoDismiss pauses on hover and closes after the pointer leaves", async ({ page }) => {
    await openAlertPage(page);
    const root = alertRoot(page);
    await page.getByLabel("Auto dismiss (ms)").fill("2000");
    await root.hover();
    await page.waitForTimeout(2500);
    await expect(root).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(root).toHaveCount(0, { timeout: 5000 });
    await expect(page.getByRole("button", { name: "Show alert" })).toBeVisible();
  });

  test("autoDismiss does not start for reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openAlertPage(page);
    await page.getByLabel("Auto dismiss (ms)").fill("300");
    await page.waitForTimeout(1000);
    await expect(alertRoot(page)).toBeVisible();
  });

  test("ErrorBoundary example catches, resets and triggers again", async ({ page }) => {
    await openAlertPage(page);
    const throwButton = page.getByRole("button", { name: "Throw an error" });
    const resetButton = page.getByRole("button", { name: "Reset boundary" });
    const boundaryAlert = page.locator("[data-kx-alert]").filter({ hasText: "The chart could not load." });

    await throwButton.click();
    await expect(boundaryAlert).toBeVisible();
    await expect(boundaryAlert).toContainText("Something went wrong");

    await resetButton.click();
    await expect(boundaryAlert).toHaveCount(0);
    await expect(page.getByText("The chart loaded fine.")).toBeVisible();

    await throwButton.click();
    await expect(boundaryAlert).toBeVisible();

    await resetButton.click();
    await expect(boundaryAlert).toHaveCount(0);
    await expect(page.getByText("The chart loaded fine.")).toBeVisible();
  });

  test("solid alerts pick a readable foreground for light custom theme colors", async ({ page }) => {
    await openAlertPage(page);
    const alerts = page
      .locator("[data-kx-alert]")
      .filter({ hasText: /light custom (primary )?color/ });
    await expect(alerts).toHaveCount(2);
    for (const alert of await alerts.all()) {
      await expect(alert).toBeVisible();
      const colors = await alert.evaluate((el) => ({
        color: getComputedStyle(el).color,
        iconColor: getComputedStyle(el.querySelector("[aria-hidden='true']") as Element).color,
      }));
      expect(colors.color).toBe("rgb(0, 0, 0)");
      expect(colors.iconColor).toBe("rgb(0, 0, 0)");
    }

    await loadAxe(page);
    const violations = await page.evaluate(async () => {
      const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
      const elements = Array.from(document.querySelectorAll("[data-kx-alert]")).filter((el) =>
        el.textContent?.includes("light custom"),
      );
      const all: { id: string; impact: string | null; nodes: string[] }[] = [];
      for (const element of elements) {
        const results = await axeGlobal.run(element, {
          runOnly: { type: "rule", values: ["color-contrast"] },
        });
        all.push(
          ...results.violations.map((item) => ({
            id: item.id,
            impact: item.impact,
            nodes: item.nodes.map((node) => node.target.join(" ")),
          })),
        );
      }
      return all;
    });
    expect(violations).toEqual([]);
  });

  test("has no axe accessibility violations", async ({ page }) => {
    await openAlertPage(page);
    await page.getByLabel("closable").check();
    await loadAxe(page);
    const violations = await runAxe(page);
    expect(violations).toEqual([]);
  });

  test("all variants keep color contrast in light and dark mode", async ({ page }) => {
    // The complete 56-case axe matrix can exceed 30 seconds on slower browsers.
    test.setTimeout(90_000);
    await openAlertPage(page);
    await loadAxe(page);
    const variantSelect = page.getByLabel("Variant");
    const colorSelect = page.getByLabel("Color");

    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      }
      for (const variant of ["subtle", "soft", "solid", "outline"]) {
        for (const color of [
          "default",
          "primary",
          "info",
          "success",
          "warning",
          "danger",
          "neutral",
        ]) {
          await variantSelect.selectOption(variant);
          await colorSelect.selectOption(color);
          const violations = await runAxe(page, ["color-contrast"]);
          expect(violations, `${theme} mode variant=${variant} color=${color}`).toEqual([]);
        }
      }
    }
  });
});
