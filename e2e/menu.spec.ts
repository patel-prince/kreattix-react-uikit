import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { relativeLuminance } from "../packages/ui/src/utils/color";

test.describe("Menu production behavior", () => {
  test.describe.configure({ timeout: 90000 });
  test("default-first playground, keyboard actions and exact generated JSX", async ({ page }) => {
    await page.goto("/menu");
    const playground = page.locator("[data-kx-menu-playground]");
    const trigger = playground.getByRole("button", { name: "Open menu", exact: true });
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("menuitem", { name: "Profile" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(menu.getByRole("menuitem", { name: "Settings" })).toBeFocused();
    await expect(menu.getByRole("menuitem", { name: "Settings" })).not.toHaveCSS(
      "outline-color",
      "rgba(0, 0, 0, 0)",
    );
    await page.keyboard.press("End");
    await expect(menu.getByRole("menuitem", { name: "Delete account" })).toBeFocused();
    await page.keyboard.press("p");
    await expect(menu.getByRole("menuitem", { name: "Profile" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await playground.getByRole("combobox", { name: "variant", exact: true }).selectOption("subtle");
    await playground.getByRole("combobox", { name: "bg", exact: true }).selectOption("primary");
    await playground.getByRole("combobox", { name: "size", exact: true }).selectOption("lg");
    await playground
      .getByRole("combobox", { name: "itemColor", exact: true })
      .selectOption("success");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("menu-playground-code");
    await expect(code).toContainText('variant="subtle"');
    await expect(code).toContainText('bg="primary"');
    await expect(code).toContainText('size="lg"');
    await expect(code).toContainText('color="success"');
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(code).not.toContainText('variant="subtle"');
    await expect(code).not.toContainText('bg="primary"');
    await expect(code).not.toContainText('size="lg"');
    await expect(code).not.toContainText('color="success"');
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await trigger.click();
    await expect(menu).toHaveAttribute("data-size", "md");
  });

  test("checkbox, radio, action, controlled state and disabled interactions", async ({ page }) => {
    await page.goto("/menu");
    const selection = page.locator('[data-demo="selection"]');
    await selection.getByRole("button", { name: "View options" }).click();
    const grid = page.getByRole("menuitemcheckbox", { name: "Show grid" });
    await expect(grid).toHaveAttribute("aria-checked", "true");
    await grid.click();
    await expect(grid).toHaveAttribute("aria-checked", "false");
    await page.getByRole("menuitemradio", { name: "Compact" }).click();
    await expect(page.getByRole("menuitemradio", { name: "Compact" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await expect(page.getByRole("menuitemradio", { name: "Comfortable" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
    await expect(selection.getByText("Grid: Off • compact")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).not.toBeVisible();

    const actions = page.locator('[data-demo="actions"]');
    await actions.getByRole("button", { name: "More actions" }).click();
    await page.getByRole("menuitem", { name: "Duplicate" }).click();
    await expect(actions.getByText("Selected: Duplicate")).toBeVisible();
    await expect(page.getByRole("menu")).not.toBeVisible();

    const controlled = page.locator('[data-demo="controlled"]');
    await controlled.getByRole("button", { name: "Open controlled" }).click();
    await page.getByRole("menuitem", { name: "Keep menu open" }).click();
    await expect(page.getByRole("menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(controlled.getByRole("button", { name: "Open controlled" })).toBeVisible();

    await page
      .locator("[data-kx-menu-playground]")
      .getByRole("button", { name: "Open menu", exact: true })
      .click();
    await expect(page.getByRole("menuitem", { name: "Billing" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  test("LTR and RTL submenus support logical keyboard direction and focus return", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/menu");
    const demo = page.locator('[data-demo="submenus"]');
    for (const dir of ["LTR", "RTL"]) {
      const trigger = demo.getByRole("button", { name: dir + " menu" });
      await trigger.focus();
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowDown");
      const sub = page.getByRole("menuitem", { name: "Export as" });
      await expect(sub).toBeFocused();
      await page.keyboard.press(dir === "LTR" ? "ArrowRight" : "ArrowLeft");
      const pdf = page.getByRole("menuitem", { name: "PDF" });
      await expect(pdf).toBeFocused();
      await expect(page.getByRole("menu")).toHaveCount(2);
      await page.keyboard.press(dir === "LTR" ? "ArrowLeft" : "ArrowRight");
      await expect(pdf).not.toBeVisible();
      await expect(sub).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("menu")).not.toBeVisible();
      await expect(trigger).toBeFocused();
    }
  });

  test("sizes, width, scroll limits, mobile clipping and reduced motion", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/menu");
    const sizes = page.locator('[data-demo="sizes"]');
    const heights: number[] = [];
    for (const size of ["sm", "md", "lg"]) {
      await sizes.getByRole("button", { name: size, exact: true }).click();
      const menu = page.getByRole("menu");
      await expect(menu).toHaveAttribute("data-size", size);
      heights.push((await menu.getByRole("menuitem", { name: "Profile" }).boundingBox())!.height);
      await expect(menu).toHaveCSS("transition-property", "none");
      await page.screenshot({ path: info.outputPath("menu-" + size + ".png") });
      await page.keyboard.press("Escape");
      await expect(menu).not.toBeVisible();
    }
    expect(heights[0]).toBeLessThan(heights[1]);
    expect(heights[1]).toBeLessThan(heights[2]);
    const scroll = page.locator('[data-demo="scroll"]');
    const trigger = scroll.getByRole("button", { name: "Choose project" });
    await trigger.click();
    const menu = page.getByRole("menu");
    const a = await trigger.boundingBox(),
      b = await menu.boundingBox();
    expect(Math.abs(a!.width - b!.width)).toBeLessThanOrEqual(2);
    expect(b!.height).toBeLessThanOrEqual(161);
    expect(await menu.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);
    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();
    await page.setViewportSize({ width: 375, height: 812 });
    await trigger.click();
    const box = await menu.boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(-1);
    expect(box!.x + box!.width).toBeLessThanOrEqual(376);
  });

  test("light and dark menu accessibility including settings and destructive actions", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/menu");
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      await page
        .locator("[data-kx-menu-playground]")
        .getByRole("button", { name: "Open menu", exact: true })
        .click();
      const menu = page.getByRole("menu");
      await expect(menu).toBeVisible();
      const item = menu.getByRole("menuitem", { name: "Settings" });
      await item.hover();
      await expect(item).toHaveCSS("outline-color", "rgba(0, 0, 0, 0)");
      await page.screenshot({ path: info.outputPath(theme + "-menu.png") });
      const findings = await page.evaluate(async (source) => {
        const script = document.createElement("script");
        script.textContent = source;
        document.head.appendChild(script);
        const result = await (window as unknown as { axe: typeof axe }).axe.run({
          include: [["[role=menu]"]],
        });
        return result.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
        }));
      }, axe.source);
      expect(findings.filter((v) => v.impact === "critical" || v.impact === "serious")).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(menu).not.toBeVisible();
    }
  });
  test("semantic item colors preserve hue, text contrast, and borderless hover in both themes", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/menu");
    const colors = ["neutral", "primary", "success", "warning", "danger", "info"];
    const demo = page.locator('[data-demo="colors"]');
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      await demo.getByRole("button", { name: "Item colors" }).click();
      const menu = page.getByRole("menu");
      const hoverPaint = new Set<string>();
      const textPaint = new Set<string>();
      for (const color of colors) {
        const item = menu.getByRole("menuitem", { name: color, exact: true });
        await expect(item).toHaveAttribute("data-color", color);
        await item.hover();
        await expect(item).toHaveCSS("outline-color", "rgba(0, 0, 0, 0)");
        const paint = await item.evaluate((node) => {
          // Canvas converts wide-gamut CSS colors to the rendered, clamped sRGB pixel.
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 1;
          const ctx = canvas.getContext("2d", { colorSpace: "srgb" })!;
          const rgb = (color: string) => {
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            const [r, g, b, alpha] = ctx.getImageData(0, 0, 1, 1).data;
            if (alpha !== 255) throw new Error("Expected opaque color: " + color);
            return "rgb(" + [r, g, b].join(", ") + ")";
          };
          return {
            background: rgb(getComputedStyle(node).backgroundColor),
            text: rgb(getComputedStyle(node).color),
            rest: rgb(getComputedStyle(node.closest('[role="menu"]')!).backgroundColor),
          };
        });
        hoverPaint.add(paint.background);
        textPaint.add(paint.text);
        const fg = relativeLuminance(paint.text);
        for (const backdrop of [paint.rest, paint.background]) {
          const lum = relativeLuminance(backdrop);
          expect(fg, color + " " + theme + " text").not.toBeNull();
          expect(lum, color + " " + theme + " bg").not.toBeNull();
          expect(
            (Math.max(fg!, lum!) + 0.05) / (Math.min(fg!, lum!) + 0.05),
            color + " " + theme + " contrast",
          ).toBeGreaterThanOrEqual(4.49);
        }
        if (color === "warning" || color === "success" || color === "danger")
          await page.screenshot({ path: info.outputPath(theme + "-menu-" + color + ".png") });
      }
      expect(hoverPaint.size).toBe(colors.length);
      expect(textPaint.size).toBe(colors.length);
      await page.keyboard.press("Escape");
      await expect(menu).not.toBeVisible();
    }
  });

  test("edge case examples: disabled, hover, long labels, non-modal no-wrap and closing selections", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/menu");
    const edge = page.locator("[data-kx-menu-edges]");
    const disabled = edge.getByRole("button", { name: "Disabled menu" });
    await expect(disabled).toBeDisabled();
    const hover = edge.getByRole("button", { name: "Hover menu" });
    await hover.hover();
    await expect(page.getByRole("menuitem", { name: "Preview" })).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(page.getByRole("menu")).not.toBeVisible();

    await page.setViewportSize({ width: 375, height: 812 });
    await edge.getByRole("button", { name: "Long label menu" }).click();
    const menu = page.getByRole("menu");
    const box = await menu.boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(-1);
    expect(box!.x + box!.width).toBeLessThanOrEqual(376);
    expect(await menu.evaluate((n) => n.scrollWidth <= n.clientWidth + 1)).toBe(true);
    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();

    const nonmodal = edge.getByRole("button", { name: "Non-modal options" });
    await nonmodal.focus();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("menuitem", { name: "Last" })).toBeFocused();
    await page.keyboard.press("Escape");
    await edge.getByRole("button", { name: "Dismissal options" }).click();
    await page.getByRole("menuitemcheckbox", { name: "Toggle and close" }).click();
    await expect(menu).not.toBeVisible();
    await edge.getByRole("button", { name: "Dismissal options" }).click();
    await page.getByRole("menuitemradio", { name: "Second and close" }).click();
    await expect(menu).not.toBeVisible();
    await edge.getByRole("button", { name: "Dismissal options" }).click();
    const advanced = page.getByRole("menuitem", { name: "Advanced" });
    await expect(advanced).toBeVisible();
    // Start on another item so hover actually enters the submenu trigger
    // even if a mobile popup opens underneath the existing mouse position.
    await page.getByRole("menuitemcheckbox", { name: "Toggle and close" }).hover();
    await advanced.hover();
    await expect(advanced).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("menuitem", { name: "Reset preferences" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();
  });
  test("panel variants use selected theme backgrounds and readable items in both modes", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/menu");
    const demo = page.locator('[data-demo="panel-colors"]');
    const colors = ["neutral", "primary", "success", "warning", "danger", "info"];
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      for (const variant of ["solid", "subtle"]) {
        const fills = new Set<string>();
        for (const bg of colors) {
          await demo.getByRole("button", { name: variant + " " + bg, exact: true }).click();
          const menu = page.getByRole("menu");
          await expect(menu).toHaveAttribute("data-variant", variant);
          await expect(menu).toHaveAttribute("data-bg", bg);
          for (const label of ["Profile", "Approve", "Delete"]) {
            const item = menu.getByRole("menuitem", { name: label, exact: true });
            await item.hover();
            await expect(item).toHaveCSS("outline-color", "rgba(0, 0, 0, 0)");
            const paint = await item.evaluate((node) => {
              const popup = node.closest('[role="menu"]')!;
              const c = document.createElement("canvas");
              c.width = c.height = 1;
              const ctx = c.getContext("2d", { colorSpace: "srgb" })!;
              const rgb = (color: string) => {
                ctx.clearRect(0, 0, 1, 1);
                ctx.fillStyle = color;
                ctx.fillRect(0, 0, 1, 1);
                const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
                if (a !== 255) throw new Error("Expected opaque " + color);
                return "rgb(" + [r, g, b].join(", ") + ")";
              };
              const cs = getComputedStyle(popup);
              return {
                rest: rgb(cs.backgroundColor),
                text: rgb(getComputedStyle(node).color),
                hover: rgb(getComputedStyle(node).backgroundColor),
                accent: rgb(cs.getPropertyValue("--kx-menu-panel-accent").trim()),
              };
            });
            fills.add(paint.rest);
            if (variant === "solid" && bg !== "neutral") expect(paint.rest).toBe(paint.accent);
            for (const backdrop of [paint.rest, paint.hover]) {
              const fg = relativeLuminance(paint.text),
                b = relativeLuminance(backdrop);
              expect(fg).not.toBeNull();
              expect(b).not.toBeNull();
              expect(
                (Math.max(fg!, b!) + 0.05) / (Math.min(fg!, b!) + 0.05),
                theme + " " + variant + " " + bg + " " + " " + label,
              ).toBeGreaterThanOrEqual(4.49);
            }
          }
          if (["primary", "warning", "danger"].includes(bg))
            await page.screenshot({
              path: info.outputPath(theme + "-" + variant + "-" + bg + ".png"),
            });
          await page.keyboard.press("Escape");
          await expect(menu).not.toBeVisible();
        }
        expect(fills.size).toBe(colors.length);
      }
    }
  });
});
