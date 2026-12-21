import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { accordionRoot, openAccordionPage } from "./accordion-helpers";

async function runAxe(page: Page, runOnly?: string[]) {
  await page.addScriptTag({ content: axe.source });
  return page.evaluate(
    async ({ runOnly }) => {
      const trigger = document.querySelector("[data-kx-accordion-trigger]");
      const element = trigger?.closest("[data-orientation]");
      if (!element) throw new Error("Accordion root not found");
      // axe-core is loaded into the page by addScriptTag above.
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

test.describe("Accordion keyboard in a real browser", () => {
  test("arrow keys, Home and End move focus between triggers", async ({ page }) => {
    await openAccordionPage(page);
    const first = page.getByRole("button", { name: "What is @kreattix/react-ui?" });
    const second = page.getByRole("button", { name: "Does it support dark mode?" });
    const third = page.getByRole("button", { name: "Is it accessible?" });

    await first.focus();
    await page.keyboard.press("ArrowDown");
    await expect(second).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(third).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(first).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(third).toBeFocused();
    await page.keyboard.press("Home");
    await expect(first).toBeFocused();
    await page.keyboard.press("End");
    await expect(third).toBeFocused();
  });

  test("Enter and Space toggle the focused item", async ({ page }) => {
    await openAccordionPage(page);
    const first = page.getByRole("button", { name: "What is @kreattix/react-ui?" });
    const second = page.getByRole("button", { name: "Does it support dark mode?" });

    await expect(first).toHaveAttribute("aria-expanded", "true");
    await second.focus();
    await page.keyboard.press("Enter");
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("Yes, via ThemeProvider")).toBeVisible();

    await page.keyboard.press("Space");
    await expect(second).toHaveAttribute("aria-expanded", "false");

    await first.focus();
    await page.keyboard.press("Space");
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("An enterprise React 19+ UI kit")).toBeVisible();
  });

  test("focus stays on an enabled trigger while arrow keys repeat", async ({ page }) => {
    await openAccordionPage(page);
    const first = page.getByRole("button", { name: "What is @kreattix/react-ui?" });
    await first.focus();
    for (let i = 0; i < 7; i += 1) {
      await page.keyboard.press(i % 2 === 0 ? "ArrowDown" : "ArrowUp");
      await expect(page.locator("[data-kx-accordion-trigger]:focus")).toHaveCount(1);
    }
  });

  test("horizontal orientation places items in one row", async ({ page }) => {
    await openAccordionPage(page);
    await page.getByLabel("horizontal").check();
    const root = accordionRoot(page);
    const direction = await root.evaluate((el) => getComputedStyle(el).flexDirection);
    expect(direction).toBe("row");
    const first = await root.locator("button").first().boundingBox();
    const second = await root.locator("button").nth(1).boundingBox();
    expect(first && second && second.x > first.x).toBe(true);
    expect(first && second && Math.abs(second.y - first.y)).toBeLessThan(2);
  });

  test("turns off motion when the user asks for reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openAccordionPage(page);
    const trigger = page.getByRole("button", { name: "What is @kreattix/react-ui?" });
    const duration = await trigger.evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(duration).toBe("0s");
  });

  test("has no axe accessibility violations, including color contrast", async ({ page }) => {
    await openAccordionPage(page);
    const violations = await runAxe(page);
    expect(violations).toEqual([]);
  });

  test("colored accordion items keep contrast in dark mode", async ({ page }) => {
    await openAccordionPage(page);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    const colorSelect = page.getByLabel("Color");
    for (const color of ["primary", "success", "warning", "danger", "info", "neutral"]) {
      await colorSelect.selectOption(color);
      const violations = await runAxe(page, ["color-contrast"]);
      expect(violations, `dark mode color=${color}`).toEqual([]);
    }
  });
});
