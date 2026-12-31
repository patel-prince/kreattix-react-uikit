import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

async function openCheckbox(page: Page) {
  await page.goto("/", { waitUntil: "commit" });
  await page.getByRole("button", { name: "Checkbox", exact: true }).click();
  await expect(page.locator('[data-kx-checkbox-gallery="default"]')).toBeVisible();
}
const example = (page: Page, gallery: string, demo: string) =>
  page.locator('[data-kx-checkbox-gallery="' + gallery + '"] [data-demo="' + demo + '"]');

test.describe("Checkbox in a real browser", () => {
  test.describe.configure({ timeout: 60000 });
  test("native defaults, label click, keyboard, states, and sizes", async ({ page }) => {
    await openCheckbox(page);
    const cb = example(page, "default", "Default");
    await expect(cb).not.toBeChecked();
    await page.getByText("Accept terms", { exact: true }).click();
    await expect(cb).toBeChecked();
    await cb.focus();
    await page.keyboard.press("Space");
    await expect(cb).not.toBeChecked();
    await expect(example(page, "states", "Mixed")).toHaveAttribute("aria-checked", "mixed");
    await expect(example(page, "states", "Disabled")).toHaveAttribute("aria-disabled", "true");
    const readonly = example(page, "states", "Read-only");
    await readonly.click();
    await expect(readonly).not.toBeChecked();
    await expect(readonly).toHaveAttribute("aria-readonly", "true");
    for (const [size, width] of [
      ["sm", 16],
      ["md", 18],
      ["lg", 22],
    ] as const) {
      const el = example(page, "sizes", size);
      const dimensions = await el.evaluate((node) => ({
        width: node.getBoundingClientRect().width,
        target: getComputedStyle(node, "::before").width,
        labelHeight: node.parentElement!.getBoundingClientRect().height,
      }));
      expect(dimensions.width).toBeCloseTo(width, 0);
      expect(parseFloat(dimensions.target)).toBeGreaterThanOrEqual(24);
      expect(dimensions.labelHeight).toBeGreaterThanOrEqual(24);
    }
  });

  test("native form submit, reset, required constraints and Form.Item binding", async ({
    page,
  }) => {
    await openCheckbox(page);
    const form = page.locator("[data-kx-checkbox-native]");
    const cb = form.locator('[data-demo="native"]');
    await expect(cb).toBeChecked();
    expect(
      await form.evaluate((node) => new FormData(node as HTMLFormElement).get("subscribe")),
    ).toBe("yes");
    expect(await form.evaluate((node) => (node as HTMLFormElement).checkValidity())).toBe(false);
    await form.locator('[data-demo="required"]').click();
    expect(await form.evaluate((node) => (node as HTMLFormElement).checkValidity())).toBe(true);
    await cb.click();
    expect(
      await form.evaluate((node) => new FormData(node as HTMLFormElement).has("subscribe")),
    ).toBe(false);
    await form.getByRole("button", { name: "Reset form" }).click();
    await expect(cb).toBeChecked();
    await expect(form.locator('[data-demo="required"]')).not.toBeChecked();
    const bound = page.locator("[data-kx-checkbox-form]");
    await bound.locator('[data-demo="form-item"]').click();
    await bound.getByRole("button", { name: "Submit Form" }).click();
    await expect(bound.locator("output")).toHaveText("true");
  });

  test("default-first playground reset and mobile layout", async ({ page }) => {
    await openCheckbox(page);
    const preview = page.locator('[data-demo="playground"]');
    await expect(preview).not.toBeChecked();
    await preview.click();
    await expect(preview).toBeChecked();
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(preview).not.toBeChecked();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(preview).toBeVisible();
    // The shared docs shell retains a fixed desktop sidebar on mobile, a
    // separately tracked issue. Check the Checkbox cards in their actual
    // available content width rather than treating shell overflow as ours.
    const widths = await page.locator("[data-kx-checkbox-gallery]").evaluateAll((sections) =>
      sections.map((section) => ({
        scroll: section.scrollWidth,
        client: section.clientWidth,
      })),
    );
    for (const width of widths) expect(width.scroll).toBeLessThanOrEqual(width.client + 1);
  });

  test("checked, unchecked and mixed indicators never shift surrounding layout", async ({
    page,
  }) => {
    test.setTimeout(120000);
    await openCheckbox(page);
    const geometry = async (field: ReturnType<Page["locator"]>) =>
      field.evaluate((node) => {
        const rect = (element: Element | null) => {
          if (!element) return null;
          const { x, y, width, height } = element.getBoundingClientRect();
          return [x + window.scrollX, y + window.scrollY, width, height];
        };
        const wrapper = node.parentElement!;
        const row = wrapper.parentElement!;
        return {
          control: rect(node),
          wrapper: rect(wrapper),
          label: rect(wrapper.querySelector(":scope > span:not([role])")),
          row: rect(row),
          next: rect(row.parentElement?.nextElementSibling ?? null),
        };
      });
    const stable = async (field: ReturnType<Page["locator"]>) => {
      await field.scrollIntoViewIfNeeded();
      const before = await geometry(field);
      await field.click();
      expect(await geometry(field)).toEqual(before);
      await field.click();
      expect(await geometry(field)).toEqual(before);
    };
    const unlabeled = page.locator('[data-demo="playground"]');
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      await waitForVisualSettled(page, "[data-kx-checkbox-gallery]");
      for (const gallery of ["default", "colors", "check-colors", "sizes", "radius"]) {
        const items = page.locator(
          '[data-kx-checkbox-gallery="' + gallery + '"] [role="checkbox"]',
        );
        for (const item of await items.all()) await stable(item);
      }
      await stable(example(page, "states", "Mixed"));
      for (const size of ["sm", "md", "lg"]) {
        await page.getByLabel("size", { exact: true }).selectOption(size);
        await stable(unlabeled);
      }
    }
  });
  test("checkColor default, auto, light and dark update check and mixed indicators without changing fill", async ({
    page,
  }) => {
    await openCheckbox(page);
    const paint = (field: ReturnType<Page["locator"]>) =>
      field.evaluate((node) => {
        const style = getComputedStyle(node);
        return { glyph: style.color, background: style.backgroundColor };
      });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      await waitForVisualSettled(page, "[data-kx-checkbox-gallery]");
      const defaultGlyph = theme === "light" ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)";
      const expected = { default: defaultGlyph, light: "rgb(255, 255, 255)", dark: "rgb(0, 0, 0)" };
      const fill = (await paint(example(page, "check-colors", "default"))).background;
      for (const mode of ["default", "auto", "light", "dark"] as const) {
        const actual = await paint(example(page, "check-colors", mode));
        expect(actual.background).toBe(fill);
        if (mode !== "auto") expect(actual.glyph).toBe(expected[mode]);
        else expect(["rgb(0, 0, 0)", "rgb(255, 255, 255)"]).toContain(actual.glyph);
      }
      for (const color of ["primary", "success", "warning", "danger", "info", "neutral"]) {
        expect((await paint(example(page, "colors", color))).glyph).toBe(defaultGlyph);
      }
      expect((await paint(example(page, "states", "Mixed"))).glyph).toBe(defaultGlyph);
      for (const name of ["Reset form", "Submit Form"]) {
        await expect(page.getByRole("button", { name, exact: true })).toHaveCSS(
          "color",
          defaultGlyph,
        );
      }
    }
    const playground = page.locator("[data-kx-checkbox-playground]");
    await playground.getByLabel("checkColor", { exact: true }).selectOption("light");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    await expect(page.getByTestId("checkbox-playground-code")).toContainText('checkColor="light"');
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    const preview = page.locator('[data-demo="playground"]');
    await page.getByRole("button", { name: "State", exact: true }).click();
    await page.getByLabel("indeterminate", { exact: true }).selectOption("true");
    await expect(preview).toHaveAttribute("aria-checked", "mixed");
    await expect(preview).toHaveCSS("color", "rgb(255, 255, 255)");
    await page.getByRole("button", { name: "Appearance", exact: true }).click();
    await page.getByLabel("checkColor", { exact: true }).selectOption("dark");
    await expect(preview).toHaveCSS("color", "rgb(0, 0, 0)");
    // Custom ThemeProvider accent: auto adapts to the real token; the
    // explicit modes retain their promised glyph regardless of that token.
    const auto = example(page, "check-colors", "auto");
    for (const [accent, expectedGlyph] of [
      ["#fff", "rgb(0, 0, 0)"],
      ["#000", "rgb(255, 255, 255)"],
    ] as const) {
      await auto.evaluate((node, color) => {
        (node.closest("[data-theme]") as HTMLElement).style.setProperty("--kx-primary", color);
      }, accent);
      await expect(auto).toHaveCSS("color", expectedGlyph);
      await expect(example(page, "check-colors", "light")).toHaveCSS("color", "rgb(255, 255, 255)");
      await expect(example(page, "check-colors", "dark")).toHaveCSS("color", "rgb(0, 0, 0)");
    }
  });
  test("checkbox examples have no axe violations in both themes", async ({ page }) => {
    await openCheckbox(page);
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      await waitForVisualSettled(page, "[data-kx-checkbox-gallery]");

      const result = await page.evaluate(async () => {
        const axe = (window as unknown as { axe: typeof import("axe-core") }).axe;
        return axe.run(
          { include: ["[data-kx-checkbox-gallery]"] },
          { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] } },
        );
      });
      expect(result.violations).toEqual([]);
      const contrasts = await page
        .locator(
          '[data-kx-checkbox-gallery="colors"] [role="checkbox"], [data-kx-checkbox-gallery="check-colors"] [data-demo="auto"]',
        )
        .evaluateAll((elements) => {
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 1;
          const ctx = canvas.getContext("2d")!;
          const luminance = (color: string) => {
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data)
              .slice(0, 3)
              .map((value) => {
                const c = value / 255;
                return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
              });
            return 0.2126 * r + 0.7152 * g + 0.0722 * b;
          };
          return elements.map((el) => {
            const style = getComputedStyle(el);
            const fg = luminance(style.color);
            const bg = luminance(style.backgroundColor);
            return {
              label: el.getAttribute("data-demo"),
              ratio: (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05),
              maxRatio: Math.max((bg + 0.05) / 0.05, 1.05 / (bg + 0.05)),
            };
          });
        });
      for (const contrast of contrasts) {
        expect(contrast.ratio, theme + " " + contrast.label).toBeGreaterThanOrEqual(3);
        if (contrast.label === "auto") expect(contrast.ratio).toBeCloseTo(contrast.maxRatio, 1);
      }
    }
  });
});
