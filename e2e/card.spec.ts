import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { openCardPage } from "./card-helpers";

async function loadAxe(page: Page) {
  await page.addScriptTag({ content: axe.source });
}

async function runAxe(
  page: Page,
  selector: string,
  options?: { contrastOnly?: boolean },
) {
  return page.evaluate(
    async ({ selector, contrastOnly }) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Element not found: ${selector}`);
      // axe-core is loaded into the page by loadAxe above.
      const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
      const results = await axeGlobal.run(
        element,
        contrastOnly ? { runOnly: { type: "rule", values: ["color-contrast"] } } : undefined,
      );
      return results.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((node) => node.target.join(" ")),
      }));
    },
    { selector, contrastOnly: options?.contrastOnly ?? false },
  );
}

test.describe("Card in a real browser", () => {
  test("has no axe accessibility violations", async ({ page }) => {
    await openCardPage(page);
    await loadAxe(page);
    for (const selector of [
      "[data-kx-card-playground]",
      "[data-kx-card-variants]",
      "[data-kx-card-sizes]",
      "[data-kx-card-header-demo]",
      "[data-kx-card-cover-demo]",
      "[data-kx-card-actions-demo]",
      "[data-kx-card-loading]",
      "[data-kx-card-grid-demo]",
      "[data-kx-card-tabs-demo]",
      "[data-kx-card-rtl]",
    ]) {
      expect(await runAxe(page, selector)).toEqual([]);
    }
  });

  test("header and meta keep contrast in light and dark mode", async ({ page }) => {
    await openCardPage(page);
    await loadAxe(page);
    expect(
      await runAxe(page, "[data-kx-card-header-demo]", { contrastOnly: true }),
    ).toEqual([]);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    // Wait for the docs theme background fade to finish before checking contrast.
    await page.waitForTimeout(200);
    expect(
      await runAxe(page, "[data-kx-card-header-demo]", { contrastOnly: true }),
    ).toEqual([]);
  });

  test("variants and hoverable behave as expected", async ({ page }) => {
    await openCardPage(page);
    const section = page.locator("[data-kx-card-variants]");
    const outlined = section.locator('[data-demo="outlined"]');
    await expect(outlined).toHaveCSS("border-top-width", "1px");
    await expect(outlined).toHaveCSS("border-top-style", "solid");

    const filled = section.locator('[data-demo="filled"]');
    const outlinedBg = await outlined.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    const filledBg = await filled.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    expect(filledBg).not.toBe(outlinedBg);

    const hoverable = section.locator('[data-demo="hoverable"]');
    await expect(hoverable).toHaveCSS("cursor", "pointer");
    const before = await hoverable.evaluate((el) => getComputedStyle(el).boxShadow);
    expect(before).toBe("none");
    await hoverable.hover();
    await expect
      .poll(() => hoverable.evaluate((el) => getComputedStyle(el).boxShadow))
      .not.toBe("none");
  });

  test("Header shows title, subtitle, avatar and extra, and Meta shows details", async ({
    page,
  }) => {
    await openCardPage(page);
    const headerCard = page.locator("[data-kx-card-header-demo] [data-demo='header']");
    const header = headerCard.locator("[data-kx-card-header]");
    await expect(header).toHaveCSS("display", "flex");
    await expect(header).toHaveCSS("border-bottom-width", "1px");
    const title = header.getByText("Weekly report", { exact: true });
    await expect(title).toBeVisible();
    await expect(header.getByText("Updated today", { exact: true })).toBeVisible();
    const extra = header.getByRole("button", { name: "Edit", exact: true });
    await expect(extra).toBeVisible();
    const titleBox = await title.boundingBox();
    const extraBox = await extra.boundingBox();
    expect((extraBox?.x ?? 0) > (titleBox?.x ?? 0)).toBe(true);
    // Avatar falls back to initials when there is no image.
    await expect(header.getByText("AL", { exact: true })).toBeVisible();

    const metaCard = page.locator("[data-kx-card-header-demo] [data-demo='meta']");
    await expect(metaCard.locator("[data-kx-card-meta]")).toBeVisible();
    await expect(metaCard.getByText("Grace Hopper", { exact: true })).toBeVisible();
    await expect(metaCard.getByText("Computer scientist and navy officer.")).toBeVisible();
    await expect(metaCard.getByText("GH", { exact: true })).toBeVisible();
  });

  test("cover renders a full-width 16:9 image for the slot and prop forms", async ({
    page,
  }) => {
    await openCardPage(page);
    const section = page.locator("[data-kx-card-cover-demo]");
    for (const demo of ["cover-slot", "cover-prop"]) {
      const card = section.locator(`[data-demo="${demo}"]`);
      const cover = card.locator("[data-kx-card-cover]");
      await expect(cover).toHaveCSS("aspect-ratio", "16 / 9");
      await expect(cover).toHaveCSS("overflow", "hidden");
      const img = cover.locator("img");
      await expect(img).toHaveCSS("object-fit", "cover");
      await expect(img).toHaveCSS("display", "block");
      const cardBox = await card.boundingBox();
      const imgBox = await img.boundingBox();
      expect(Math.abs((cardBox?.width ?? 0) - (imgBox?.width ?? 0)) < 4).toBe(true);
      expect((imgBox?.height ?? 0) > 0).toBe(true);
      const naturalWidth = await img.evaluate(
        (el) => (el as HTMLImageElement).naturalWidth,
      );
      expect(naturalWidth).toBeGreaterThan(0);
    }
    await expect(
      section.locator("[data-demo='cover-slot'] img"),
    ).toHaveAttribute("alt", "Blue gradient cover");
  });

  test("actions slot and actions prop render buttons in the footer row", async ({ page }) => {
    await openCardPage(page);
    const section = page.locator("[data-kx-card-actions-demo]");

    const slot = section.locator("[data-demo='actions-slot']");
    const slotActions = slot.locator("[data-kx-card-actions]");
    await expect(slotActions).toHaveCSS("display", "flex");
    await expect(slotActions).toHaveCSS("border-top-width", "1px");
    await expect(slotActions.getByRole("button", { name: "Cancel", exact: true })).toBeVisible();
    await expect(slotActions.getByRole("button", { name: "Publish", exact: true })).toBeVisible();

    const propCard = section.locator("[data-demo='actions-prop']");
    const propActions = propCard.locator("[data-kx-card-actions]");
    await expect(propActions).toHaveCSS("border-top-width", "1px");
    await expect(propActions.locator('[class*="actionItem"]')).toHaveCount(3);
    await expect(propActions.getByRole("button", { name: "Share", exact: true })).toBeVisible();
    await expect(propActions.getByRole("button", { name: "Copy", exact: true })).toBeVisible();
    await expect(propActions.getByRole("button", { name: "Open", exact: true })).toBeVisible();
  });

  test("loading shows a skeleton, sets aria-busy, and hides content", async ({ page }) => {
    await openCardPage(page);
    const section = page.locator("[data-kx-card-loading]");
    const card = section.locator("[data-demo='loading']");
    await expect(card).toHaveAttribute("data-loading", "true");
    await expect(card).toHaveAttribute("aria-busy", "true");
    await expect(card.locator("[data-kx-card-skeleton]")).toHaveCount(1);
    await expect(card.locator('[class*="skeletonLine"]')).toHaveCount(3);
    await expect(card.getByText("Hidden while loading")).toHaveCount(0);
    await expect(card.getByText("Loading", { exact: true })).toHaveCount(1);

    const rows = section.locator("[data-demo='loading-rows']");
    await expect(rows.locator('[class*="skeletonLine"]')).toHaveCount(5);
  });

  test("grid cells wrap by span and remove the body padding", async ({ page }) => {
    await openCardPage(page);
    const card = page.locator("[data-kx-card-grid-demo] [data-demo='grid']");
    const body = card.locator("[data-kx-card-body]");
    await expect(body).toHaveCSS("padding-top", "0px");
    const cells = card.locator("[data-kx-card-grid]");
    await expect(cells).toHaveCount(5);

    const cardBox = await card.boundingBox();
    const firstBox = await cells.nth(0).boundingBox();
    const secondBox = await cells.nth(1).boundingBox();
    const thirdBox = await cells.nth(2).boundingBox();
    const fifthBox = await cells.nth(4).boundingBox();

    expect(Math.abs((firstBox?.y ?? 0) - (secondBox?.y ?? 0)) < 1).toBe(true);
    expect((thirdBox?.y ?? 0) > (firstBox?.y ?? 0)).toBe(true);
    expect(
      Math.abs((firstBox?.width ?? 0) - (cardBox?.width ?? 0) / 2) < 2,
    ).toBe(true);
    expect(
      Math.abs((fifthBox?.width ?? 0) - (cardBox?.width ?? 0)) < 4,
    ).toBe(true);
    await expect(cells.nth(0)).toHaveCSS("border-right-width", "1px");
    await expect(cells.nth(0)).toHaveCSS("border-bottom-width", "1px");
  });

  test("tabs are accessible, switch content, and support the keyboard", async ({ page }) => {
    await openCardPage(page);
    const section = page.locator("[data-kx-card-tabs-demo]");
    const card = section.locator("[data-demo='tabs-content']");
    const tablist = card.getByRole("tablist", { name: "Card tabs" });
    await expect(tablist).toBeVisible();
    const tabOverflow = await tablist.evaluate((el) => ({
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
    }));
    expect(tabOverflow.scrollHeight).toBeLessThanOrEqual(tabOverflow.clientHeight);

    const overview = card.getByRole("tab", { name: "Overview", exact: true });
    const activity = card.getByRole("tab", { name: "Activity", exact: true });
    const settings = card.getByRole("tab", { name: "Settings", exact: true });
    await expect(overview).toHaveAttribute("aria-selected", "true");
    await expect(overview).toHaveAttribute("tabindex", "0");
    await expect(activity).toHaveAttribute("tabindex", "-1");
    await expect(settings).toBeDisabled();

    const panel = card.getByRole("tabpanel");
    await expect(panel).toHaveAttribute("id", (await overview.getAttribute("aria-controls")) ?? "");
    await expect(panel).toHaveAttribute(
      "aria-labelledby",
      (await overview.getAttribute("id")) ?? "",
    );
    await expect(panel.getByText("Overview content for the project.")).toBeVisible();
    await expect(card.getByRole("button", { name: "More", exact: true })).toBeVisible();

    await activity.click();
    await expect(activity).toHaveAttribute("aria-selected", "true");
    await expect(overview).toHaveAttribute("aria-selected", "false");
    await expect(panel.getByText("Recent activity appears here.")).toBeVisible();
    await expect(panel).toHaveAttribute(
      "aria-labelledby",
      (await activity.getAttribute("id")) ?? "",
    );

    // ArrowRight skips the disabled Settings tab and wraps to Overview.
    await activity.focus();
    await page.keyboard.press("ArrowRight");
    await expect(overview).toBeFocused();
    await expect(overview).toHaveAttribute("aria-selected", "true");

    await page.keyboard.press("End");
    await expect(activity).toBeFocused();
    await expect(activity).toHaveAttribute("aria-selected", "true");

    await page.keyboard.press("Home");
    await expect(overview).toBeFocused();
    await expect(overview).toHaveAttribute("aria-selected", "true");
  });

  test("controlled tabs update the content", async ({ page }) => {
    await openCardPage(page);
    const controlled = page.locator("[data-kx-card-tabs-demo] [data-demo='tabs-controlled']");
    const panel = controlled.getByRole("tabpanel");
    await expect(panel.getByText("Controlled overview content.")).toBeVisible();
    await controlled.getByRole("tab", { name: "Settings", exact: true }).click();
    await expect(panel.getByText("Controlled settings content.")).toBeVisible();
    await expect(
      controlled.getByRole("tab", { name: "Settings", exact: true }),
    ).toHaveAttribute("aria-selected", "true");
  });

  test("size presets change padding and the shortcut header renders", async ({ page }) => {
    await openCardPage(page);
    const section = page.locator("[data-kx-card-sizes]");
    const small = section.locator("[data-demo='size-small']");
    const medium = section.locator("[data-demo='size-medium']");
    const large = section.locator("[data-demo='size-large']");
    await expect(small).toHaveAttribute("data-size", "small");
    await expect(small.locator("[data-kx-card-body]")).toHaveCSS("padding-top", "12px");
    await expect(medium.locator("[data-kx-card-body]")).toHaveCSS("padding-top", "16px");
    await expect(large.locator("[data-kx-card-body]")).toHaveCSS("padding-top", "24px");

    const shortcut = section.locator("[data-demo='shortcut']");
    const header = shortcut.locator("[data-kx-card-header]");
    await expect(header.getByText("Shortcut header", { exact: true })).toBeVisible();
    await expect(header.getByText("Top-level props", { exact: true })).toBeVisible();
    await expect(header.getByRole("button", { name: "Edit", exact: true })).toBeVisible();
  });

  test("grid hover background can be turned off", async ({ page }) => {
    await openCardPage(page);
    const section = page.locator("[data-kx-card-grid-demo]");
    const hoverCell = section.locator("[data-demo='grid'] [data-kx-card-grid]").nth(0);
    const before = await hoverCell.evaluate((el) => getComputedStyle(el).backgroundColor);
    await hoverCell.hover();
    await expect
      .poll(() => hoverCell.evaluate((el) => getComputedStyle(el).backgroundColor))
      .not.toBe(before);

    const staticCell = section.locator("[data-demo='grid-static'] [data-kx-card-grid]").nth(0);
    const staticBefore = await staticCell.evaluate((el) => getComputedStyle(el).backgroundColor);
    await staticCell.hover();
    await page.waitForTimeout(250);
    expect(await staticCell.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      staticBefore,
    );
  });

  test("tab extras can sit on both sides of the tabs", async ({ page }) => {
    await openCardPage(page);
    const card = page.locator("[data-kx-card-tabs-demo] [data-demo='tabs-extras']");
    const tablist = card.getByRole("tablist", { name: "Card tabs" });
    await expect(tablist).toHaveCSS("column-gap", "4px");
    await expect(tablist).toHaveCSS("overflow-y", "hidden");
    const extrasOverflow = await tablist.evaluate((el) => ({
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
    }));
    expect(extrasOverflow.scrollHeight).toBeLessThanOrEqual(extrasOverflow.clientHeight);
    const left = card.getByRole("button", { name: "Filter", exact: true });
    const right = card.getByRole("button", { name: "Add", exact: true });
    const firstTab = card.getByRole("tab", { name: "One", exact: true });
    const secondTab = card.getByRole("tab", { name: "Two", exact: true });
    await expect(left).toBeVisible();
    await expect(right).toBeVisible();
    const [leftBox, rightBox, firstBox, secondBox] = await Promise.all([
      left.boundingBox(),
      right.boundingBox(),
      firstTab.boundingBox(),
      secondTab.boundingBox(),
    ]);
    expect((leftBox?.x ?? 0) < (firstBox?.x ?? 0)).toBe(true);
    expect((rightBox?.x ?? 0) > (secondBox?.x ?? 0)).toBe(true);
  });

  test("RTL flips the header layout", async ({ page }) => {
    await openCardPage(page);
    const rtl = page.locator("[data-kx-card-rtl] [data-demo='rtl']");
    await expect(rtl).toHaveCSS("direction", "rtl");
    const title = rtl.getByText("تقرير أسبوعي", { exact: true });
    const extra = rtl.getByRole("button", { name: "تعديل", exact: true });
    await expect(title).toBeVisible();
    await expect(extra).toBeVisible();
    const titleBox = await title.boundingBox();
    const extraBox = await extra.boundingBox();
    expect((extraBox?.x ?? 0) < (titleBox?.x ?? 0)).toBe(true);
    await expect(rtl.getByRole("button", { name: "حفظ", exact: true })).toBeVisible();
  });
});
