import { expect, test } from "@playwright/test";

test.use({
  launchOptions: {
    ignoreDefaultArgs: ["--hide-scrollbars"],
    args: ["--disable-features=OverlayScrollbar"],
  },
});
for (const [kind, placement] of [
  ["Modal", null],
  ["Menu", null],
  ["Drawer", "right"],
  ["Drawer", "left"],
  ["Drawer", "top"],
  ["Drawer", "bottom"],
] as const) {
  test(`${kind}${placement ? " " + placement : ""} compensates native scrollbar width without moving page content`, async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1100, height: 720 });
    await page.goto("/" + kind.toLowerCase());
    // A DOM locator is intentional: while modal, the trigger is inaccessible
    // to assistive tech but its layout position must remain unchanged.
    const trigger = placement
      ? page.locator("button").filter({ hasText: new RegExp("^" + placement + "$") })
      : page
          .locator(`[data-kx-${kind.toLowerCase()}-playground] button`)
          .filter({ hasText: new RegExp(kind === "Menu" ? "^Open menu$" : `^Open ${kind}$`) });
    await trigger.scrollIntoViewIfNeeded();
    const before = await trigger.boundingBox();
    const metrics = await page.evaluate(() => ({
      x: window.scrollX,
      y: window.scrollY,
      width: document.body.getBoundingClientRect().width,
      gutter: innerWidth - document.documentElement.clientWidth,
    }));
    expect(metrics.gutter).toBeGreaterThan(0);
    await trigger.click();
    const compensation = page.locator("html[data-kx-overlay-scroll-lock]");
    await expect(compensation).toHaveCount(1);
    await expect(compensation).toHaveCSS("scrollbar-gutter", "auto");
    await expect(page.locator("[data-kx-locked-scrollbar]")).toHaveCount(0);
    if (kind !== "Menu") {
      const backdrop = page.locator('[data-kx-overlay-backdrop="0"][data-open]');
      await expect(backdrop).toBeVisible();
      const rect = await backdrop.boundingBox();
      expect(rect!.x).toBeCloseTo(0, 0);
      expect(rect!.width).toBeCloseTo(1100, 0);
      expect(rect!.height).toBeCloseTo(720, 0);
      if (placement) {
        const popup = page.locator('[data-kx-overlay-depth="0"][data-open]');
        const bounds = (await popup.boundingBox())!;
        if (placement === "right") expect(bounds.x + bounds.width).toBeCloseTo(1100, 0);
        if (placement === "left") expect(bounds.x).toBeCloseTo(0, 0);
        if (placement === "top" || placement === "bottom") {
          expect(bounds.x).toBeCloseTo(0, 0);
          expect(bounds.width).toBeCloseTo(1100, 0);
          if (placement === "top") expect(bounds.y).toBeCloseTo(0, 0);
          else expect(bounds.y + bounds.height).toBeCloseTo(720, 0);
        }
      }
    }
    const locked = await page.evaluate(() => ({
      x: scrollX,
      y: scrollY,
      width: document.body.getBoundingClientRect().width,
      locked: ["hidden", "clip"].some(
        (v) =>
          getComputedStyle(document.documentElement).overflowY === v ||
          getComputedStyle(document.body).overflowY === v,
      ),
    }));
    expect(locked.locked).toBe(true);
    expect(locked.width).toBeCloseTo(metrics.width, 0);
    expect(locked.x).toBe(metrics.x);
    expect(locked.y).toBe(metrics.y);
    expect((await trigger.boundingBox())!.x).toBeCloseTo(before!.x, 0);
    await page.mouse.move(1, 1);
    await page.mouse.wheel(0, 400);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(metrics.y);
    await page.screenshot({
      path: info.outputPath(kind + (placement ? "-" + placement : "") + "-scroll-lock.png"),
    });
    await page.keyboard.press("Escape");
    await expect(compensation).toHaveCount(0);
    expect((await trigger.boundingBox())!.x).toBeCloseTo(before!.x, 0);
    expect(await page.evaluate(() => scrollY)).toBe(metrics.y);
  });
}
