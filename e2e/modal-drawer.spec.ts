import { expect, test } from "@playwright/test";
import axe from "axe-core";

for (const kind of ["Modal", "Drawer"] as const) {
  test.describe(kind + " production behavior", () => {
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/" + kind.toLowerCase());
    });

    test("playground defaults, accessible name, focus return and Escape", async ({ page }) => {
      const g = page.locator("[data-kx-" + kind.toLowerCase() + "-playground]");
      const trigger = g.getByRole("button", { name: "Open " + kind, exact: true });
      await trigger.click();
      const dialog = page.getByRole("dialog", {
        name: kind === "Modal" ? "Confirm action" : "Workspace settings",
      });
      await expect(dialog).toBeVisible();
      await expect(dialog).toHaveAccessibleDescription("Review the details before continuing.");
      // Test real hit-testing, not only a visible bounding box or local z-index.
      await expect
        .poll(() =>
          dialog.evaluate((element) => {
            const rect = element.getBoundingClientRect();
            return element.contains(
              document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2),
            );
          }),
        )
        .toBe(true);
      if (kind === "Drawer") {
        // Native Drawer initially focuses its popup; the first Tab enters the controls.
        await expect(dialog).toBeFocused();
        await page.keyboard.press("Tab");
      }
      await expect(
        dialog.getByRole("button", { name: "Close " + kind.toLowerCase(), exact: true }),
      ).toBeFocused();
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press("Tab");
        await expect
          .poll(() => dialog.evaluate((node) => node.contains(document.activeElement)))
          .toBe(true);
      }
      await page.addScriptTag({ content: axe.source });
      const violations = await page.evaluate(async () =>
        (
          await (window as any).axe.run(document.querySelector('[role="dialog"]'), {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
          })
        ).violations.map((v: any) => v.id),
      );
      expect(violations).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    });

    test("protected dismissal, custom close, and backdrop", async ({ page }) => {
      await page.getByRole("button", { name: "Protected action", exact: true }).click();
      const protectedDialog = page.getByRole("dialog", { name: "Protected action" });
      await expect(protectedDialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(protectedDialog).toBeVisible();
      await page.mouse.click(4, 4);
      await expect(protectedDialog).toBeVisible();
      await protectedDialog.getByRole("button", { name: "Done" }).click();
      await expect(protectedDialog).toBeHidden();
      await page.getByRole("button", { name: "Custom button", exact: true }).click();
      const custom = page.getByRole("dialog", { name: "Custom button" });
      await expect(custom.getByRole("button", { name: "Close " + kind.toLowerCase() })).toHaveText(
        "ESC",
      );
      await custom.getByRole("button", { name: "Close " + kind.toLowerCase() }).click();
      await expect(custom).toBeHidden();
      await page.getByRole("button", { name: "Custom icon", exact: true }).click();
      const icon = page.getByRole("dialog", { name: "Custom icon" });
      await expect(icon).toBeVisible();
      await page.mouse.click(4, 4);
      await expect(icon).toBeHidden();
    });

    test("body scroll, fixed header and footer, light/dark mobile geometry", async ({
      page,
    }, info) => {
      for (const theme of ["light", "dark"]) {
        if (theme === "dark")
          await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        await page.setViewportSize({ width: 390, height: 720 });
        await page.getByRole("button", { name: "Open long content", exact: true }).click();
        const dialog = page.getByRole("dialog", { name: "Long content" });
        await expect(dialog).toBeVisible();
        const rect = await dialog.boundingBox();
        expect(rect!.x).toBeGreaterThanOrEqual(-1);
        expect(rect!.y).toBeGreaterThanOrEqual(-1);
        expect(rect!.x + rect!.width).toBeLessThanOrEqual(391);
        expect(rect!.y + rect!.height).toBeLessThanOrEqual(721);
        const header = dialog.getByRole("heading", { name: "Long content" });
        const footer = dialog.getByRole("button", { name: "Done" });
        const before = [await header.boundingBox(), await footer.boundingBox()];
        const body = dialog.locator('div[class*="_body_"]').first();
        expect(await body.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
        await body.evaluate((el) => {
          el.scrollTop = el.scrollHeight;
        });
        expect(await body.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
        expect(await header.boundingBox()).toEqual(before[0]);
        expect(await footer.boundingBox()).toEqual(before[1]);
        await page.screenshot({ path: info.outputPath(kind + "-" + theme + ".png") });
        await footer.click();
        await expect(dialog).toBeHidden();
        await page.setViewportSize({ width: 1280, height: 720 });
      }
    });

    test("form submit, custom initial focus and nested tabbed overlay", async ({ page }) => {
      await page.getByRole("button", { name: "Edit profile", exact: true }).click();
      const dialog = page.getByRole("dialog", { name: "Edit profile" });
      const input = dialog.getByRole("textbox", { name: /Name/ });
      await expect(input).toBeFocused();
      await dialog.getByRole("button", { name: "Save profile" }).click();
      await expect(dialog).toBeVisible();
      await expect(input).toHaveAttribute("aria-invalid", "true");
      await input.fill("Taylor");
      await dialog.getByRole("button", { name: "Save profile" }).click();
      await expect(dialog).toBeHidden();
      await expect(page.getByRole("status").filter({ hasText: "Saved: Taylor" })).toBeVisible();
      await page.getByRole("button", { name: "Open tabbed settings" }).click();
      const parent = page.getByRole("dialog", { name: "Tabbed settings" });
      await parent.getByRole("tab", { name: "Security" }).click();
      await parent.getByRole("button", { name: "Open nested overlay" }).click();
      const nested = page.getByRole("dialog", { name: "Nested confirmation" });
      await expect(nested).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(nested).toBeHidden();
      await expect(parent).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(parent).toBeHidden();
    });
  });
}

test("drawer placements and full sizes remain within mobile viewport", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/drawer");
  await page.setViewportSize({ width: 375, height: 667 });
  const g = page.locator("[data-kx-drawer-playground]");
  await g.getByRole("combobox", { name: "size", exact: true }).selectOption("full");
  for (const edge of ["right", "left", "top", "bottom"]) {
    await g.getByRole("combobox", { name: "placement", exact: true }).selectOption(edge);
    await g.getByRole("button", { name: "Open Drawer", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Workspace settings" });
    await expect(dialog).toBeVisible();
    const rect = await dialog.boundingBox();
    expect(rect!.x).toBeGreaterThanOrEqual(-1);
    expect(rect!.y).toBeGreaterThanOrEqual(-1);
    expect(rect!.x + rect!.width).toBeLessThanOrEqual(376);
    expect(rect!.y + rect!.height).toBeLessThanOrEqual(668);
    await dialog.getByRole("button", { name: "Confirm", exact: true }).click();
    await expect(dialog).toBeHidden();
  }
});

test("top aligned full modal stays within the mobile viewport; kept-mounted content stays hidden", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/modal");
  await page.setViewportSize({ width: 375, height: 667 });
  const g = page.locator("[data-kx-modal-playground]");
  await g.getByRole("combobox", { name: "size", exact: true }).selectOption("full");
  await g.getByRole("combobox", { name: "centered", exact: true }).selectOption("false");
  await g.getByRole("button", { name: "Behavior", exact: true }).click();
  await g.getByRole("combobox", { name: "keepMounted", exact: true }).selectOption("true");
  const trigger = g.getByRole("button", { name: "Open Modal", exact: true });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Confirm action" });
  await expect(dialog).toBeVisible();
  const rect = await dialog.boundingBox();
  expect(rect!.y).toBeGreaterThan(0);
  expect(rect!.y + rect!.height).toBeLessThanOrEqual(668);
  await dialog.getByRole("button", { name: "Confirm", exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText("Change your preferences or confirm an action.")).toBeAttached();
  await expect(page.getByText("Change your preferences or confirm an action.")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test.describe("recursive overlay stacking", () => {
  for (const root of ["Modal", "Drawer"] as const) {
    test(`${root} stack preserves order across same-type and mixed nested overlays`, async ({
      page,
    }, info) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/" + root.toLowerCase());
      const other = root === "Modal" ? "Drawer" : "Modal";
      const stack = [root, root, root, other, root] as const;
      await page.getByRole("button", { name: `Start ${root} stack`, exact: true }).click();
      for (let depth = 0; depth < stack.length; depth++) {
        if (depth > 0) {
          const previous = page.getByRole("dialog", {
            name: `${stack[depth - 1]} level ${depth}`,
            exact: true,
          });
          await previous
            .getByRole("button", { name: `Open ${stack[depth]} level ${depth + 1}`, exact: true })
            .click();
        }
        const top = page.getByRole("dialog", {
          name: `${stack[depth]} level ${depth + 1}`,
          exact: true,
        });
        await expect(top).toBeVisible();
        const topZ = await top.evaluate((node) => Number(getComputedStyle(node).zIndex));
        const backdrop = page.locator(`[data-kx-overlay-backdrop="${depth}"][data-open]`);
        await expect(backdrop).toBeVisible();
        const backdropZ = await backdrop.evaluate((node) => Number(getComputedStyle(node).zIndex));
        expect(topZ).toBeGreaterThan(backdropZ);
        if (depth > 0) {
          const parent = page.locator(`[data-kx-overlay-depth="${depth - 1}"][data-open]`);
          if (stack[depth - 1] === "Modal") {
            await expect(parent).toHaveAttribute("data-nested-dialog-open", "");
          } else if (stack[depth] === "Drawer") {
            await expect(parent).toHaveAttribute("data-nested-drawer-open", "");
          }
          const previousZ = await parent.evaluate((node) => Number(getComputedStyle(node).zIndex));
          expect(backdropZ).toBeGreaterThan(previousZ);
        }
        for (let index = 0; index <= depth; index++) {
          if (stack[index] !== "Drawer") continue;
          const drawer = page.locator(`[data-kx-overlay-depth="${index}"][data-open]`);
          const count = stack
            .slice(index + 1, depth + 1)
            .filter((kind) => kind === "Drawer").length;
          await expect
            .poll(() =>
              drawer.evaluate((node) => Number.parseFloat(getComputedStyle(node).translate)),
            )
            .toBe(-12 * count || 0);
        }
        // Base UI completes focus placement asynchronously after the portal opens.
        // Require focus to settle inside the newest overlay, not merely visibility.
        await expect
          .poll(() => top.evaluate((el) => el.contains(document.activeElement)))
          .toBe(true);
      }
      await page.screenshot({ path: info.outputPath(root + "-mixed-stack.png") });
      for (let depth = stack.length - 1; depth >= 0; depth--) {
        const current = page.getByRole("dialog", {
          name: `${stack[depth]} level ${depth + 1}`,
          exact: true,
        });
        await page.keyboard.press("Escape");
        await expect(current).toBeHidden();
        if (depth > 0) {
          const parent = page.getByRole("dialog", {
            name: `${stack[depth - 1]} level ${depth}`,
            exact: true,
          });
          await expect(parent).toBeVisible();
          await expect(
            parent.getByRole("button", {
              name: `Open ${stack[depth]} level ${depth + 1}`,
              exact: true,
            }),
          ).toBeFocused();
        }
      }
      await expect(
        page.getByRole("button", { name: `Start ${root} stack`, exact: true }),
      ).toBeFocused();
    });
  }
});
