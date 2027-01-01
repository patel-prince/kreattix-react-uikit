import { expect, test, type Locator } from "@playwright/test";
import axe from "axe-core";
import { relativeLuminance } from "../packages/ui/src/utils/color";

async function selected(list: Locator, name: string) {
  await expect(list.getByRole("tab", { name, exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
}
test.describe("Tabs production behavior", () => {
  test.describe.configure({ timeout: 120000 });
  test("shared playground, default selection, manual keyboard activation and reset", async ({
    page,
  }) => {
    await page.goto("/tabs");
    const g = page.locator("[data-kx-tabs-playground]");
    const list = g.getByRole("tablist");
    await selected(list, "Account");
    await list.getByRole("tab", { name: "Account" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(list.getByRole("tab", { name: "Security" })).toBeFocused();
    await selected(list, "Account");
    await page.keyboard.press("Enter");
    await selected(list, "Security");
    await expect(g.getByRole("tabpanel")).toHaveText("Manage your password and sign-in.");
    await g.getByRole("combobox", { name: "variant", exact: true }).selectOption("segmented");
    await g.getByRole("combobox", { name: "color", exact: true }).selectOption("success");
    await g.getByRole("button", { name: "Layout", exact: true }).click();
    await g.getByRole("combobox", { name: "overflow", exact: true }).selectOption("wrap");
    await g.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = g.getByTestId("tabs-playground-code");
    await expect(code).toContainText('variant="segmented"');
    await expect(code).toContainText('color="success"');
    await expect(code).toContainText('overflow="wrap"');
    await g.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(code).not.toContainText('variant="segmented"');
    await expect(code).not.toContainText('color="success"');
    await expect(code).not.toContainText('overflow="wrap"');
  });
  test("six variants active indicator geometry, light/dark and RTL", async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tabs");
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      for (const variant of [
        "underline",
        "soft",
        "pill",
        "enclosed",
        "enclosed-soft",
        "segmented",
      ]) {
        const demo = page.locator('[data-kx-tabs-variants] [data-demo="' + variant + '"]');
        const list = demo.getByRole("tablist");
        const tab = list.getByRole("tab", { name: "Security", exact: true });
        await tab.click();
        await selected(list, "Security");
        const rect = await tab.boundingBox();
        const indicator = list.locator('span[aria-hidden="true"]').first();
        if (["underline", "soft", "segmented"].includes(variant)) {
          await expect(indicator).toBeVisible();
          const box = await indicator.boundingBox();
          expect(Math.abs(box!.x - rect!.x), theme + " " + variant + " x").toBeLessThanOrEqual(2);
          expect(
            Math.abs(box!.width - rect!.width),
            theme + " " + variant + " width",
          ).toBeLessThanOrEqual(2);
          if (variant === "segmented")
            expect(Math.abs(box!.height - rect!.height)).toBeLessThanOrEqual(2);
          await expect(indicator).toHaveCSS("transition-property", "none");
        }
        await page.screenshot({ path: info.outputPath(theme + "-" + variant + ".png") });
      }
    }
    const orientation = page.locator('[data-demo="orientation"]');
    const rtl = orientation.locator('[dir="rtl"][data-variant="segmented"]').getByRole("tablist");
    await rtl.getByRole("tab", { name: "Account" }).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(rtl.getByRole("tab", { name: "Security" })).toBeFocused();
    await page.keyboard.press("Enter");
    await selected(rtl, "Security");
    const vert = orientation
      .locator('[dir="ltr"][data-kx-orientation="vertical"]')
      .getByRole("tablist");
    await vert.getByRole("tab", { name: "Account" }).focus();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await selected(vert, "Security");
  });
  test("all semantic colors, selected text contrast and exact indicator", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tabs");
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      for (const color of ["primary", "success", "warning", "danger", "info", "neutral"]) {
        const list = page
          .locator('[data-kx-tabs-colors] [data-demo="' + color + '"]')
          .getByRole("tablist");
        const tab = list.getByRole("tab", { name: "Security" });
        await tab.click();
        const paint = await tab.evaluate((node) => {
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 1;
          const ctx = canvas.getContext("2d", { colorSpace: "srgb" })!;
          const rgb = (c: string) => {
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = c;
            ctx.fillRect(0, 0, 1, 1);
            return (
              "rgb(" + Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)).join(", ") + ")"
            );
          };
          const root = node.closest("[data-kx-orientation][dir]")!;
          const cs = getComputedStyle(root);
          const ind = node.parentElement!.querySelector('span[aria-hidden="true"]')!;
          let ancestor: Element | null = node;
          let bg = "rgba(0, 0, 0, 0)";
          while (ancestor && bg === "rgba(0, 0, 0, 0)") {
            bg = getComputedStyle(ancestor).backgroundColor;
            ancestor = ancestor.parentElement;
          }
          return {
            fg: rgb(getComputedStyle(node).color),
            bg: rgb(bg),
            indicator: rgb(getComputedStyle(ind).backgroundColor),
            accent: rgb(cs.getPropertyValue("--kx-tabs-color").trim()),
          };
        });
        expect(paint.indicator).toBe(paint.accent);
        const fg = relativeLuminance(paint.fg),
          bg = relativeLuminance(paint.bg);
        expect(fg).not.toBeNull();
        expect(bg).not.toBeNull();
        expect(
          (Math.max(fg!, bg!) + 0.05) / (Math.min(fg!, bg!) + 0.05),
          theme + " " + color,
        ).toBeGreaterThanOrEqual(4.49);
        if (color === "success" || color === "warning")
          await page.screenshot({ path: info.outputPath(theme + "-" + color + ".png") });
      }
    }
  });
  test("controlled null, auto activation, disabled tabs and keepMounted form state", async ({
    page,
  }) => {
    await page.goto("/tabs");
    const controlled = page.locator('[data-demo="controlled"]');
    await controlled.getByRole("button", { name: "Select security" }).click();
    await selected(controlled.getByRole("tablist"), "Security");
    await controlled.getByRole("button", { name: "Clear selection" }).click();
    await expect(controlled.getByRole("tabpanel")).toHaveCount(0);
    await controlled.getByRole("tab", { name: "Account" }).click();
    await selected(controlled.getByRole("tablist"), "Account");
    const auto = page.locator('[data-demo="activation"]').getByRole("tablist");
    await auto.getByRole("tab", { name: "Account" }).focus();
    await page.keyboard.press("ArrowRight");
    await selected(auto, "Security");
    await page.keyboard.press("End");
    await selected(auto, "Billing");
    await page.keyboard.press("ArrowRight");
    await selected(auto, "Billing");
    const disabled = page.locator('[data-demo="icons"]').getByRole("tab", { name: "Billing" });
    await expect(disabled).toBeDisabled();
    const kept = page.locator('[data-demo="keep-mounted"]');
    await kept.getByRole("textbox", { name: "Project name" }).fill("Nested settings");
    await kept.getByRole("tab", { name: "Preview" }).click();
    await expect(kept.getByRole("textbox", { name: "Project name" })).not.toBeVisible();
    await kept.getByRole("tab", { name: "Form" }).click();
    await expect(kept.getByRole("textbox", { name: "Project name" })).toHaveValue(
      "Nested settings",
    );
  });
  test("nested appearance and keyboard state remain isolated; narrow Modal/Drawer scroll locally", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tabs");
    const nested = page.locator('[data-demo="nested"]');
    const outer = nested.getByRole("tablist", { name: "Outer tabs" }),
      inner = nested.getByRole("tablist", { name: "Inner tabs" });
    const big = outer.getByRole("tab", { name: "Settings" }),
      small = inner.getByRole("tab", { name: "Profile" });
    expect((await big.boundingBox())!.height).toBeGreaterThan((await small.boundingBox())!.height);
    await expect(inner).toHaveAttribute("data-variant", "underline");
    await expect(inner).not.toHaveAttribute("data-full-width");
    await inner.getByRole("tab", { name: "Preferences" }).click();
    await selected(outer, "Settings");
    await selected(inner, "Preferences");
    await page.screenshot({ path: info.outputPath("nested-tabs.png") });
    const scroll = page.locator('[data-demo="overflow"]').getByRole("tablist");
    expect(await scroll.evaluate((n) => n.scrollWidth > n.clientWidth)).toBe(true);
    await scroll.getByRole("tab", { name: "Section 1", exact: true }).focus();
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    const end = scroll.getByRole("tab", { name: "Section 12", exact: true });
    await expect(end).toBeFocused();
    await selected(scroll, "Section 12");
    await expect
      .poll(async () => {
        const a = await scroll.boundingBox(),
          b = await end.boundingBox();
        return b!.x + b!.width <= a!.x + a!.width + 2;
      })
      .toBe(true);
    await page.setViewportSize({ width: 375, height: 812 });
    for (const kind of ["Modal", "Drawer"]) {
      await page.getByRole("button", { name: "Tabs in " + kind }).click();
      const dialog = page.getByRole("dialog");
      const list = dialog.getByRole("tablist");
      await expect(list).toBeVisible();
      expect(await list.evaluate((n) => n.scrollWidth > n.clientWidth)).toBe(true);
      await list.getByRole("tab", { name: "Section 1", exact: true }).focus();
      await page.keyboard.press("End");
      await page.keyboard.press("Enter");
      await selected(list, "Section 12");
      await expect(dialog.getByRole("tabpanel")).toHaveText("Section 12 content");
      // Drawer retains its entrance animation even under reduced-motion today.
      // Assert the final geometry, not an intermediate translated frame.
      await expect
        .poll(async () => {
          const rect = await list.boundingBox();
          return rect !== null && rect.x >= -1 && rect.x + rect.width <= 376;
        })
        .toBe(true);
      await page.screenshot({ path: info.outputPath("tabs-" + kind + ".png") });
      await dialog.getByRole("button", { name: "Close " + kind.toLowerCase() }).click();
      await expect(dialog).not.toBeVisible();
    }
  });
  test("light and dark keyboard/accessibility check and no horizontal body overflow", async ({
    page,
  }) => {
    // Audit settled colors in both themes, independently of transition frames.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tabs");
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      const results = await page.evaluate(async (source) => {
        const script = document.createElement("script");
        script.textContent = source;
        document.head.appendChild(script);
        const r = await (window as unknown as { axe: typeof axe }).axe.run({
          include: [["[data-kx-tabs-playground]"], ["[data-demo=nested]"], ["[data-demo=icons]"]],
        });
        return r.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
        }));
      }, axe.source);
      expect(results.filter((v) => v.impact === "critical" || v.impact === "serious")).toEqual([]);
    }
    await page.setViewportSize({ width: 375, height: 812 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      376,
    );
  });
  test("Soft hover and animated indicator stay visible; Enclosed selected bottom seam is removed", async ({
    page,
  }, info) => {
    await page.goto("/tabs");
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      const soft = page.locator('[data-kx-tabs-variants] [data-demo="soft"]').getByRole("tablist");
      const a = soft.getByRole("tab", { name: "Account" }),
        b = soft.getByRole("tab", { name: "Security" });
      await a.click();
      await b.hover();
      const radius = await b.evaluate((e) => getComputedStyle(e).borderRadius);
      expect(radius).toBe(await a.evaluate((e) => getComputedStyle(e).borderRadius));
      const indicator = soft.locator('span[aria-hidden="true"]').first();
      await expect(indicator).toHaveCSS("z-index", "1");
      const motion = await b.evaluate((e) => getComputedStyle(e).transitionProperty);
      expect(motion).not.toContain("border-color");
      await soft.evaluate((node) => {
        (
          window as unknown as {
            tabFrames: Array<{ width: number; height: number; index: string; display: string }>;
          }
        ).tabFrames = [];
        const start = performance.now();
        function frame() {
          const el = node.querySelector('span[aria-hidden="true"]')!;
          const r = el.getBoundingClientRect(),
            c = getComputedStyle(el);
          (
            window as unknown as {
              tabFrames: Array<{ width: number; height: number; index: string; display: string }>;
            }
          ).tabFrames.push({
            width: r.width,
            height: r.height,
            index: c.zIndex,
            display: c.display,
          });
          if (performance.now() - start < 400) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      });
      await b.click();
      await expect
        .poll(() => indicator.boundingBox().then((r) => r?.width ?? 0))
        .toBeGreaterThan(0);
      await page.waitForTimeout(450);
      const frames = await page.evaluate(
        () =>
          (
            window as unknown as {
              tabFrames: Array<{ width: number; height: number; index: string; display: string }>;
            }
          ).tabFrames,
      );
      expect(frames.length).toBeGreaterThan(4);
      expect(
        frames.every(
          (f) => f.width > 0 && f.height === 2 && f.index === "1" && f.display === "block",
        ),
      ).toBe(true);
      await page.screenshot({ path: info.outputPath(theme + "-soft-stable.png") });
      for (const v of ["enclosed", "enclosed-soft"]) {
        const list = page
          .locator('[data-kx-tabs-variants] [data-demo="' + v + '"]')
          .getByRole("tablist");
        const tab = list.getByRole("tab", { name: "Security" });
        await expect(tab).toHaveCSS("transition-property", "color");
        await tab.click();
        await expect(tab).toHaveCSS("background-clip", "border-box");
        const stroke = await tab.evaluate((n) => {
          const cs = getComputedStyle(n);
          return {
            top: cs.borderTopWidth,
            left: cs.borderLeftWidth,
            right: cs.borderRightWidth,
            bottom: cs.borderBottomWidth,
          };
        });
        expect(stroke).toEqual({
          top: "1px",
          left: "1px",
          right: "1px",
          bottom: "0px",
        });
        expect(await list.evaluate((n) => getComputedStyle(n).boxShadow)).toContain(
          "0px -1px 0px 0px inset",
        );
        await page.screenshot({ path: info.outputPath(theme + "-" + v + "-no-seam.png") });
        const inactive = list.getByRole("tab", { name: "Account", exact: true });
        await inactive.hover();
        if (v === "enclosed-soft") {
          await expect(inactive).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
          await expect(inactive).toHaveCSS("background-size", "100% calc(100% - 1px)");
          await expect(inactive).toHaveCSS("background-repeat", "no-repeat");
        }
        const boxes = await Promise.all([
          inactive.boundingBox(),
          tab.boundingBox(),
          list.boundingBox(),
        ]);
        expect(
          Math.abs(boxes[0]!.y + boxes[0]!.height - boxes[2]!.y - boxes[2]!.height),
        ).toBeLessThanOrEqual(0.5);
        expect(
          Math.abs(boxes[1]!.y + boxes[1]!.height - boxes[2]!.y - boxes[2]!.height),
        ).toBeLessThanOrEqual(0.5);
        await list.screenshot({ path: info.outputPath(theme + "-" + v + "-hover.png") });
        // Keyboard focus is visually distinct and cannot draw over the baseline.
        await inactive.focus();
        await page.keyboard.press("ArrowRight");
        await expect(tab).toBeFocused();
        await expect(tab).toHaveCSS("outline-color", "rgba(0, 0, 0, 0)");
        const label = tab.locator("span").first();
        await expect(label).toHaveCSS("outline-width", "2px");
        await expect(label).toHaveCSS("outline-style", "solid");
        await list.screenshot({ path: info.outputPath(theme + "-" + v + "-keyboard.png") });
        await page.keyboard.press("Tab");
        const panel = page
          .locator('[data-kx-tabs-variants] [data-demo="' + v + '"]')
          .getByRole("tabpanel");
        await expect(panel).toBeFocused();
        await expect(panel).toHaveCSS("outline-color", "rgba(0, 0, 0, 0)");
        await expect(panel).toHaveCSS("outline-offset", "-2px");
        expect(await panel.evaluate((n) => getComputedStyle(n).boxShadow)).toContain(
          "0px -2px 0px 0px inset",
        );
      }
    }
  });
  test("wrapped tabs occupy multiple rows and selected indicator follows each row", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tabs");
    const demo = page.locator('[data-demo="wrap"]');
    const list = demo.getByRole("tablist", { name: "Wrapped tabs" });
    await expect(list).toHaveAttribute("data-overflow", "wrap");
    const rowCount = await list
      .getByRole("tab")
      .evaluateAll(
        (nodes) => new Set(nodes.map((n) => Math.round(n.getBoundingClientRect().top))).size,
      );
    expect(rowCount).toBeGreaterThan(1);
    expect(await list.evaluate((n) => n.scrollWidth <= n.clientWidth + 1)).toBe(true);
    const indicator = list.locator('span[aria-hidden="true"]').first();
    for (const value of [1, 4, 8, 2]) {
      const tab = list.getByRole("tab", { name: "Section " + value, exact: true });
      await tab.click();
      await selected(list, "Section " + value);
      const t = await tab.boundingBox(),
        i = await indicator.boundingBox();
      expect(Math.abs(i!.x - t!.x)).toBeLessThanOrEqual(2);
      expect(Math.abs(i!.width - t!.width)).toBeLessThanOrEqual(2);
      expect(Math.abs(i!.y + i!.height - t!.y - t!.height)).toBeLessThanOrEqual(2);
    }
    await list.getByRole("tab", { name: "Section 2", exact: true }).focus();
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await selected(list, "Section 8");
    await page.screenshot({ path: info.outputPath("tabs-wrapped.png") });
    await page.setViewportSize({ width: 375, height: 812 });
    await list.getByRole("tab", { name: "Section 4", exact: true }).click();
    const tab = list.getByRole("tab", { name: "Section 4", exact: true });
    const t = await tab.boundingBox(),
      i = await indicator.boundingBox();
    expect(Math.abs(i!.y + i!.height - t!.y - t!.height)).toBeLessThanOrEqual(2);
    expect(await list.evaluate((n) => n.scrollWidth <= n.clientWidth + 1)).toBe(true);
  });
  test("all 72 variant and semantic color combinations preserve active text contrast, fullWidth uses equal widths", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tabs");
    const g = page.locator("[data-kx-tabs-playground]");
    const list = g.getByRole("tablist");
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      for (const variant of [
        "underline",
        "soft",
        "pill",
        "enclosed",
        "enclosed-soft",
        "segmented",
      ]) {
        await g.getByRole("combobox", { name: "variant", exact: true }).selectOption(variant);
        for (const color of ["primary", "success", "warning", "danger", "info", "neutral"]) {
          await g.getByRole("combobox", { name: "color", exact: true }).selectOption(color);
          const tab = list.getByRole("tab", { name: "Account", exact: true });
          await expect(tab).toHaveAttribute("aria-selected", "true");
          const paint = await tab.evaluate((n) => {
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 1;
            const c = canvas.getContext("2d", { colorSpace: "srgb" })!;
            function pixel() {
              return (
                "rgb(" + Array.from(c.getImageData(0, 0, 1, 1).data.slice(0, 3)).join(", ") + ")"
              );
            }
            const ancestors = [] as Element[];
            let current: Element | null = n;
            while (current) {
              ancestors.unshift(current);
              current = current.parentElement;
            }
            c.fillStyle = "#fff";
            c.fillRect(0, 0, 1, 1);
            for (const e of ancestors) {
              if (e === n && n.getAttribute("data-variant") === "segmented") {
                const i = n.parentElement!.querySelector('span[aria-hidden="true"]');
                if (i) {
                  c.fillStyle = getComputedStyle(i).backgroundColor;
                  c.fillRect(0, 0, 1, 1);
                }
              }
              c.fillStyle = getComputedStyle(e).backgroundColor;
              c.fillRect(0, 0, 1, 1);
            }
            const bg = pixel();
            c.clearRect(0, 0, 1, 1);
            c.fillStyle = getComputedStyle(n).color;
            c.fillRect(0, 0, 1, 1);
            return { bg, fg: pixel() };
          });
          const fg = relativeLuminance(paint.fg),
            bg = relativeLuminance(paint.bg);
          expect(
            (Math.max(fg!, bg!) + 0.05) / (Math.min(fg!, bg!) + 0.05),
            theme + " " + variant + " " + color,
          ).toBeGreaterThanOrEqual(4.49);
        }
      }
    }
    const equal = page.locator('[data-demo="alignment"]').getByRole("tablist").first();
    const widths = await equal
      .getByRole("tab")
      .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().width));
    expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
  });
  test("closable and dynamic tabs add, rename, remove, recover focus, and keep accessible controls", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tabs");
    const demo = page.locator('[data-demo="dynamic"]');
    const list = demo.getByRole("tablist", { name: "Documents" });
    const add = demo.getByRole("button", { name: "Add document" });
    const a = list.getByRole("tab", { name: "Document 1", exact: true });
    await expect(a).toHaveAttribute("aria-selected", "true");
    expect(await add.evaluate((n) => n.closest('[role="tablist"]') === null)).toBe(true);
    const close = demo.getByRole("button", { name: "Close Document 2" });
    expect(await close.evaluate((n) => n.closest('[role="tab"]') === null)).toBe(true);
    await close.click();
    await expect(list.getByRole("tab", { name: "Document 2", exact: true })).toHaveCount(0);
    await expect(a).toHaveAttribute("aria-selected", "true");
    await add.click();
    const c = list.getByRole("tab", { name: "Document 3", exact: true });
    await expect(c).toHaveAttribute("aria-selected", "true");
    await demo.getByRole("textbox", { name: "Rename tab" }).fill("Invoice");
    await demo.getByRole("button", { name: "Rename selected tab" }).click();
    const renamed = list.getByRole("tab", { name: "Invoice", exact: true });
    await expect(renamed).toHaveAttribute("aria-selected", "true");
    await expect(demo.getByRole("tabpanel")).toHaveText("Invoice content");
    await renamed.focus();
    await page.keyboard.press("Delete");
    await expect(renamed).toHaveCount(0);
    await expect(a).toBeFocused();
    await expect(a).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Delete");
    await expect(demo.getByText("No documents. Add a tab to begin.")).toBeVisible();
    await expect(add).toBeFocused();
    await expect(list).toHaveCount(0);
    await add.click();
    await expect(list.getByRole("tab", { name: "Document 4" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await page.screenshot({ path: info.outputPath("dynamic-tabs.png") });
    const results = await page.evaluate(async (source) => {
      const script = document.createElement("script");
      script.textContent = source;
      document.head.appendChild(script);
      const r = await (window as unknown as { axe: typeof axe }).axe.run({
        include: [["[data-demo=dynamic]"]],
      });
      return r.violations.map((v) => ({ id: v.id, impact: v.impact, description: v.description }));
    }, axe.source);
    expect(results.filter((v) => v.impact === "critical" || v.impact === "serious")).toEqual([]);
  });
});
