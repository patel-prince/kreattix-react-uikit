import { expect, test, type Page } from "@playwright/test";

async function swipe(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [from] });
    for (let step = 1; step <= 10; step++) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [
          {
            x: from.x + ((to.x - from.x) * step) / 10,
            y: from.y + ((to.y - from.y) * step) / 10,
          },
        ],
      });
      await page.waitForTimeout(18);
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  } finally {
    await cdp.detach();
  }
}

test.describe("Native Drawer feature examples", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1100, height: 720 });
    await page.goto("/drawer");
  });

  test("controlled native snap points change actual visible height", async ({ page }) => {
    await page.getByRole("button", { name: "Open snap sheet", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Snap points", exact: true });
    await expect(dialog).toBeVisible();
    const visibleHeight = () =>
      dialog.evaluate((node) => Math.round(innerHeight - node.getBoundingClientRect().top));
    await expect.poll(visibleHeight).toBe(360);
    for (const [label, height] of [
      ["90%", 648],
      ["25%", 180],
      ["50%", 360],
    ] as const) {
      await dialog.getByRole("button", { name: label, exact: true }).click();
      await expect.poll(visibleHeight).toBe(height);
    }
    await dialog.getByRole("button", { name: "Close drawer" }).click();
    await expect(dialog).toBeHidden();
  });

  test("detached native triggers restore focus to the trigger used", async ({ page }) => {
    for (const label of ["Open from A", "Open from B"]) {
      const trigger = page.getByRole("button", { name: label, exact: true });
      await trigger.click();
      const dialog = page.getByRole("dialog", { name: "Detached drawer", exact: true });
      await expect(dialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    }
  });

  test("non-modal and indent use native interaction state", async ({ page }) => {
    await page.getByRole("button", { name: "Open non-modal", exact: true }).click();
    const drawer = page.getByRole("dialog", { name: "Non-modal drawer", exact: true });
    await expect(drawer).toBeVisible();
    await page.getByRole("button", { name: "Background clicks: 0", exact: true }).click();
    await expect(
      page.getByRole("button", { name: "Background clicks: 1", exact: true }),
    ).toBeVisible();
    await expect(drawer).toBeVisible();
    await drawer.getByRole("button", { name: "Close drawer" }).click();
    await expect(drawer).toBeHidden();
    await page.getByRole("button", { name: "Open indent demo", exact: true }).click();
    const indent = page
      .locator("[data-active]")
      .filter({ hasText: "Content indents while a drawer" })
      .first();
    await expect(indent).toBeVisible();
    const indentDrawer = page.getByRole("dialog", { name: "Indent drawer" });
    await indentDrawer.getByRole("button", { name: "Close drawer" }).click();
    await expect(indentDrawer).toBeHidden();
    await expect(indent).toHaveCount(0);
  });

  test("keyboard aware bottom sheet and native gesture examples", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 720 });
    await page.getByRole("button", { name: "Open keyboard-aware sheet", exact: true }).click();
    const keyboardSheet = page.getByRole("dialog", { name: "Keyboard-aware sheet" });
    await expect(keyboardSheet).toBeVisible();
    const input = keyboardSheet.getByRole("textbox", { name: "Device name" });
    await input.fill("Phone");
    await expect(input).toHaveValue("Phone");
    await expect(input).toBeFocused();
    await keyboardSheet.getByRole("button", { name: "Close drawer" }).click();
    await expect(keyboardSheet).toBeHidden();
    for (const [button, title, enabled] of [
      ["Open swipeable drawer", "Swipe enabled", true],
      ["Open protected swipe drawer", "Swipe disabled", false],
    ] as const) {
      await page.getByRole("button", { name: button, exact: true }).click();
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog).toBeVisible();
      const box = (await dialog.boundingBox())!;
      const from = { x: box.x + 16, y: box.y + 18 };
      await swipe(page, from, { x: Math.min(386, box.x + box.width - 4), y: from.y });
      if (enabled) await expect(dialog).toBeHidden();
      else {
        await expect(dialog).toBeVisible();
        await dialog.getByRole("button", { name: "Close drawer", exact: true }).click();
        await expect(dialog).toBeHidden();
      }
    }
    const area = page.getByText("Swipe left here", { exact: true });
    await area.scrollIntoViewIfNeeded();
    const b = (await area.boundingBox())!;
    await swipe(
      page,
      { x: b.x + b.width - 10, y: b.y + b.height / 2 },
      { x: b.x + 8, y: b.y + b.height / 2 },
    );
    const swipeDrawer = page.getByRole("dialog", { name: "Swipe-open drawer", exact: true });
    await expect(swipeDrawer).toBeVisible();
    await swipeDrawer.getByRole("button", { name: "Close drawer" }).click();
    await expect(swipeDrawer).toBeHidden();
  });
});
