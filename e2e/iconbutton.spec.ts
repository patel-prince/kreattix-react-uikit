import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";

async function openIconButtonPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "IconButton", exact: true }).click();
  await expect(page.locator("[data-kx-iconbutton-variants]")).toBeVisible();
}

function demo(page: Page, section: string, name: string) {
  return page.locator(`[data-kx-iconbutton-${section}] [data-demo="${name}"]`);
}

test.describe("IconButton in a real browser", () => {
  test("uses square size tokens in all six variants and three sizes", async ({ page }) => {
    await openIconButtonPage(page);
    for (const variant of ["solid", "outline", "ghost", "soft", "dashed", "link"]) {
      const button = demo(page, "variants", variant);
      await expect(button).toHaveCSS("width", "38px");
      await expect(button).toHaveCSS("height", "38px");
      await expect(button).toHaveCSS("padding-left", "0px");
      await button.hover();
      await page.mouse.down();
      await expect(button).toHaveCSS("box-shadow", "none");
      await page.mouse.up();
    }
    for (const [size, px] of [
      ["sm", "32px"],
      ["md", "38px"],
      ["lg", "44px"],
    ]) {
      const button = demo(page, "sizes", size);
      await expect(button).toHaveCSS("width", px);
      await expect(button).toHaveCSS("height", px);
    }
  });

  test("all semantic and preset colors preserve default theme foreground", async ({ page }) => {
    await openIconButtonPage(page);
    const semantic = page.locator("[data-kx-iconbutton-semantic] button[data-demo]");
    const presets = page.locator("[data-kx-iconbutton-preset] button[data-demo]");
    await expect(semantic).toHaveCount(7);
    await expect(presets).toHaveCount(21);
    const all = page.locator(
      "[data-kx-iconbutton-semantic] button[data-demo], [data-kx-iconbutton-preset] button[data-demo]",
    );
    const verify = async (color: string) =>
      expect(
        await all.evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).color)),
      ).toEqual(Array(28).fill(color));
    await verify("rgb(255, 255, 255)");
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await verify("rgb(0, 0, 0)");
  });

  test("default and Reset omit optional props and auto foreground stays stable", async ({
    page,
  }) => {
    await openIconButtonPage(page);
    const playground = page.locator("[data-kx-iconbutton-playground]");
    const preview = playground.getByTestId("iconbutton-playground-preview");
    await expect(preview).toHaveAccessibleName("Favorite");
    await expect(preview).toHaveCSS("color", "rgb(255, 255, 255)");
    await playground.getByLabel("color", { exact: true }).selectOption("red");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("iconbutton-playground-code");
    await expect(code).toContainText('color="red"');
    await expect(code).not.toContainText("variant=");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(code).not.toContainText("color=");
    const auto = demo(page, "auto-contrast", "auto");
    const rest = await auto.evaluate((el) => getComputedStyle(el).color);
    await auto.hover();
    await expect(auto).toHaveCSS("color", rest);
    await page.mouse.down();
    await expect(auto).toHaveCSS("color", rest);
    await page.mouse.up();
  });

  test("loading and native links preserve names and block disabled interaction", async ({
    page,
  }) => {
    await openIconButtonPage(page);
    const loading = demo(page, "loading", "Loading");
    await expect(loading).toBeDisabled();
    await expect(loading).toHaveAccessibleName("Saving");
    await expect(loading).toHaveAttribute("aria-busy", "true");
    await expect(loading.locator("svg circle")).toHaveCount(1);
    const disabled = demo(page, "disabled", "true");
    await expect(disabled).toBeDisabled();
    const link = demo(page, "links", "Native link");
    await expect(link).toHaveAttribute("href", "#iconbutton-link-target");
    await expect(link).toHaveAccessibleName("Jump to link destination");
    const unavailable = demo(page, "links", "Disabled link");
    await expect(unavailable).toHaveAttribute("aria-disabled", "true");
    await expect(unavailable).not.toHaveAttribute("href", /./);
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#iconbutton-link-target$/);
  });

  test("icon-only controls have accessible names in both themes", async ({ page }) => {
    await openIconButtonPage(page);
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      const violations = await page.evaluate(async () => {
        const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
        const result = await axeGlobal.run("[data-kx-iconbutton-gallery]", {
          runOnly: {
            type: "rule",
            values: ["button-name", "link-name", "aria-valid-attr", "aria-valid-attr-value"],
          },
        });
        return result.violations.map((item) => item.id);
      });
      expect(violations).toEqual([]);
    }
  });
});
