import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

async function openTextareaPage(page: Page) {
  await page.goto("/", { waitUntil: "commit" });
  await page.getByRole("button", { name: "Textarea", exact: true }).click();
  await expect(page.locator("[data-kx-textarea-default]")).toBeVisible();
}

function demo(page: Page, gallery: string, label: string) {
  return page.locator(`[data-kx-textarea-${gallery}] textarea[data-demo="${label}"]`);
}

async function dimensions(field: ReturnType<Page["locator"]>) {
  return field.evaluate((el) => {
    const style = getComputedStyle(el);
    const box = el.getBoundingClientRect();
    return {
      height: box.height,
      width: box.width,
      scroll: el.scrollHeight,
      client: el.clientHeight,
      overflowY: style.overflowY,
    };
  });
}

test.describe("Textarea in a real browser", () => {
  test.describe.configure({ timeout: 60000 });
  test("renders actual native defaults, isolated variants, sizes, radii and dimensions", async ({
    page,
  }) => {
    await openTextareaPage(page);
    const initial = demo(page, "default", "Default");
    await expect(initial).toHaveValue("");
    await expect(initial).not.toHaveAttribute("placeholder", /./);
    await expect(initial).toHaveAttribute("rows", "3");
    await expect(initial).toHaveClass(/variant-outline/);
    await expect(initial).toHaveClass(/size-md/);
    await expect(initial).toHaveCSS("resize", "vertical");
    for (const variant of ["outline", "filled", "ghost"])
      await expect(demo(page, "variants", variant)).toHaveClass(new RegExp("variant-" + variant));
    for (const [size, font] of [
      ["sm", "13px"],
      ["md", "14px"],
      ["lg", "16px"],
    ])
      await expect(demo(page, "sizes", size)).toHaveCSS("font-size", font);
    for (const radius of ["none", "sm", "md", "lg"])
      await expect(demo(page, "radius", radius)).toHaveClass(new RegExp("radius-" + radius));
    await expect(demo(page, "radius", "none")).toHaveCSS("border-top-left-radius", "0px");
    await expect(demo(page, "dimensions", "rows")).toHaveAttribute("rows", "5");
    await expect(demo(page, "dimensions", "cols")).toHaveAttribute("cols", "30");
    await expect(demo(page, "native", "dir")).toHaveAttribute("dir", "rtl");
  });

  test("manual resize directions remain native; autosize grows, shrinks, caps and reflows", async ({
    page,
  }) => {
    await openTextareaPage(page);
    for (const resize of ["none", "vertical", "horizontal", "both"])
      await expect(demo(page, "resize", resize)).toHaveCSS("resize", resize);
    const automatic = demo(page, "autosize", "autoSize");
    const bounded = demo(page, "autosize", "bounded");
    const initial = await dimensions(automatic);
    await expect(automatic).toHaveCSS("resize", "none");
    await automatic.fill("one\ntwo\nthree\nfour\nfive\nsix");
    await expect
      .poll(async () => (await dimensions(automatic)).height)
      .toBeGreaterThan(initial.height);
    await automatic.fill("");
    await expect.poll(async () => (await dimensions(automatic)).height).toBe(initial.height);
    const boundedStart = await dimensions(bounded);
    await bounded.fill("one\ntwo\nthree\nfour\nfive\nsix");
    await expect
      .poll(async () => (await dimensions(bounded)).height)
      .toBeGreaterThan(boundedStart.height);
    const capped = await dimensions(bounded);
    expect(capped.width).toBe(boundedStart.width);
    expect(capped.scroll).toBeGreaterThan(capped.client);
    expect(capped.overflowY).toBe("auto");
    await bounded.fill("one\ntwo\nthree\nfour\nfive\nsix\nseven\neight\nnine");
    await expect.poll(async () => (await dimensions(bounded)).height).toBe(capped.height);
    await bounded.fill("");
    await expect.poll(async () => (await dimensions(bounded)).height).toBe(boundedStart.height);
    expect((await dimensions(bounded)).width).toBe(boundedStart.width);

    // Width changes must remeasure wrapped text even when the value is unchanged.
    await automatic.evaluate((el) => {
      el.style.width = "320px";
    });
    await automatic.fill("A long line with words that wrap naturally. ".repeat(12));
    const wide = await dimensions(automatic);
    await automatic.evaluate((el) => {
      el.style.width = "130px";
    });
    await expect
      .poll(async () => (await dimensions(automatic)).height)
      .toBeGreaterThan(wide.height);
  });

  test("character count, custom formatter and named styling slots follow native values", async ({
    page,
  }) => {
    await openTextareaPage(page);
    const count = demo(page, "count", "maxLength");
    await expect(count).toHaveAccessibleDescription("8 / 20");
    await count.fill("Hello");
    await expect(count).toHaveAccessibleDescription("5 / 20");
    const remaining = demo(page, "formatter", "remaining");
    await expect(remaining).toHaveAccessibleDescription("12 remaining");
    await remaining.fill("abcde");
    await expect(remaining).toHaveAccessibleDescription("15 remaining");
    const slots = page.locator("[data-kx-textarea-slots]");
    await expect(slots.locator(".custom-root")).toBeVisible();
    await expect(slots.locator(".custom-textarea")).toBeVisible();
    await expect(slots.locator(".custom-count")).toBeVisible();
    await expect(slots.locator(".custom-clear")).toBeVisible();
    await expect(slots.locator('textarea[data-demo="styles"]')).toHaveCSS("font-weight", "500");
  });

  test("clear updates both native and controlled values, keyboard focus and callback", async ({
    page,
  }) => {
    await openTextareaPage(page);
    const uncontrolled = page.locator("[data-kx-textarea-clearable]");
    const field = uncontrolled.locator("textarea");
    const clear = uncontrolled.getByRole("button", { name: "Clear textarea" });
    const target = await clear.boundingBox();
    expect(target?.width).toBeGreaterThanOrEqual(24);
    expect(target?.height).toBeGreaterThanOrEqual(24);
    await clear.click();
    await expect(field).toHaveValue("");
    await expect(field).toBeFocused();
    await expect(clear).toHaveCount(0);
    await field.fill("new value");
    await clear.focus();
    await page.keyboard.press("Enter");
    await expect(field).toHaveValue("");
    await expect(field).toBeFocused();
    const notification = page.locator("[data-kx-textarea-onclear]");
    await notification.getByRole("button", { name: "Clear textarea" }).click();
    await expect(notification.getByText("Clear actions: 1", { exact: true })).toBeVisible();
    const controlled = page.locator("[data-kx-textarea-controlled]");
    await controlled.getByRole("button", { name: "Clear textarea" }).click();
    await expect(controlled.locator("textarea")).toHaveValue("");
    await expect(controlled.locator("textarea")).toHaveAccessibleDescription("0");
  });

  test("native form reset resynchronizes autosize and live count", async ({ page }) => {
    await openTextareaPage(page);
    const section = page.locator("[data-kx-textarea-reset]");
    const field = section.locator("textarea");
    const initial = await dimensions(field);
    await field.fill("one\ntwo\nthree\nfour\nfive\nsix");
    await expect(field).toHaveAccessibleDescription("27");
    await expect.poll(async () => (await dimensions(field)).height).toBeGreaterThan(initial.height);
    await section.getByRole("button", { name: "Reset form" }).click();
    await expect(field).toHaveValue("Initial value");
    await expect(field).toHaveAccessibleDescription("13");
    await expect.poll(async () => (await dimensions(field)).height).toBe(initial.height);
  });

  test("clear glyph and 24px target align with the first text line in all sizes and themes", async ({
    page,
  }) => {
    await openTextareaPage(page);
    const playground = page.locator("[data-kx-textarea-playground]");
    const field = page.getByTestId("textarea-playground-preview");
    await playground.getByRole("button", { name: "State & validation", exact: true }).click();
    await playground.getByLabel("clearable", { exact: true }).selectOption("true");
    await field.fill("First line");
    const geometry = () =>
      field.evaluate((el) => {
        const computed = getComputedStyle(el);
        const box = el.getBoundingClientRect();
        const button = el.parentElement!.querySelector<HTMLButtonElement>(
          'button[aria-label="Clear textarea"]',
        )!;
        const target = button.getBoundingClientRect();
        const glyph = button.querySelector("svg")!.getBoundingClientRect();
        const lineCenter =
          box.top +
          parseFloat(computed.borderTopWidth) +
          parseFloat(computed.paddingTop) +
          parseFloat(computed.lineHeight) / 2;
        const endInset =
          computed.direction === "rtl" ? target.left - box.left : box.right - target.right;
        const scrollbar =
          el.offsetWidth -
          el.clientWidth -
          parseFloat(computed.borderLeftWidth) -
          parseFloat(computed.borderRightWidth);
        return {
          delta: Math.abs(target.top + target.height / 2 - lineCenter),
          glyphDelta: Math.abs(glyph.top + glyph.height / 2 - lineCenter),
          width: target.width,
          height: target.height,
          endInset,
          paddingEnd: parseFloat(computed.paddingInlineEnd),
          scrollbar,
        };
      });
    const check = async () => {
      await expect.poll(async () => (await geometry()).delta).toBeLessThanOrEqual(0.5);
      const g = await geometry();
      expect(g.glyphDelta).toBeLessThanOrEqual(0.5);
      expect(g.width).toBeGreaterThanOrEqual(24);
      expect(g.height).toBeGreaterThanOrEqual(24);
      expect(g.paddingEnd).toBeGreaterThanOrEqual(g.endInset + g.width + 3);
      expect(g.endInset).toBeGreaterThanOrEqual(g.scrollbar + 2);
    };
    for (const mode of ["light", "dark"]) {
      if (mode === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      for (const size of ["sm", "md", "lg"]) {
        await playground.getByRole("button", { name: "Appearance", exact: true }).click();
        await playground.getByLabel("size", { exact: true }).selectOption(size);
        await check();
      }
    }
    await playground.getByRole("button", { name: "Native textarea", exact: true }).click();
    await playground.getByLabel("dir", { exact: true }).selectOption("rtl");
    await playground.getByRole("button", { name: "Sizing & resize", exact: true }).click();
    await playground.getByLabel("autoSize", { exact: true }).selectOption("true");
    await playground.getByLabel("maxRows", { exact: true }).selectOption("3");
    await field.fill("one\ntwo\nthree\nfour\nfive\nsix\nseven\neight");
    await expect
      .poll(async () => (await dimensions(field)).scroll)
      .toBeGreaterThan((await dimensions(field)).client);
    await check();
    await playground.getByRole("button", { name: "Clear textarea", exact: true }).click();
    await expect(field).toHaveValue("");
    await expect(field).toBeFocused();
  });

  test("default-first playground has exact JSX, Reset clears typed value, and RTL clears at logical end", async ({
    page,
  }) => {
    await openTextareaPage(page);
    const playground = page.locator("[data-kx-textarea-playground]");
    const preview = page.getByTestId("textarea-playground-preview");
    await preview.fill("Typed value");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(preview).toHaveValue("");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = page.getByTestId("textarea-playground-code");
    await expect(code).toContainText('<Textarea aria-label="Textarea playground" />');
    await playground.getByRole("button", { name: "Sizing & resize", exact: true }).click();
    await playground.getByLabel("autoSize", { exact: true }).selectOption("true");
    await playground.getByLabel("minRows", { exact: true }).selectOption("2");
    await playground.getByLabel("maxRows", { exact: true }).selectOption("4");
    await expect(code).toContainText("autoSize={{ minRows: 2, maxRows: 4 }}");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(code).toContainText('<Textarea aria-label="Textarea playground" />');
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await playground.getByRole("button", { name: "State & validation", exact: true }).click();
    await playground.getByLabel("clearable", { exact: true }).selectOption("true");
    await preview.fill("RTL text");
    await playground.getByRole("button", { name: "Native textarea", exact: true }).click();
    await playground.getByLabel("dir", { exact: true }).selectOption("rtl");
    const clear = playground.getByRole("button", { name: "Clear textarea" });
    const fieldBox = await preview.boundingBox();
    const clearBox = await clear.boundingBox();
    expect(clearBox!.x).toBeGreaterThanOrEqual(fieldBox!.x);
    expect(clearBox!.x).toBeLessThan(fieldBox!.x + fieldBox!.width / 2);
    await clear.click();
    await expect(preview).toHaveValue("");
  });

  test("status, native disabled/read-only and full width remain usable in both themes", async ({
    page,
  }) => {
    await openTextareaPage(page);
    for (const mode of ["light", "dark"]) {
      if (mode === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      await expect(demo(page, "status", "error")).toHaveAttribute("aria-invalid", "true");
      await expect(demo(page, "status", "error")).toHaveClass(/error/);
      await expect(demo(page, "status", "success")).not.toHaveAttribute("aria-invalid", "true");
      await expect(demo(page, "disabled", "disabled")).toBeDisabled();
      await expect(demo(page, "readonly", "readOnly")).toHaveAttribute("readonly", "");
      const wide = demo(page, "fullwidth", "fullWidth");
      const box = await wide.boundingBox();
      const container = await page.locator("[data-kx-textarea-fullwidth]").boundingBox();
      expect(box!.width).toBeGreaterThan(container!.width - 32);
    }
    await page.setViewportSize({ width: 768, height: 900 });
    const workspace = page.getByTestId("textarea-playground-workspace");
    const dimensions = await workspace.evaluate((el) => ({
      width: el.clientWidth,
      scroll: el.scrollWidth,
    }));
    expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.width + 1);
  });

  test("actual textarea examples have no axe accessibility violations in both themes", async ({
    page,
  }) => {
    test.setTimeout(90000);
    await openTextareaPage(page);
    await page.addScriptTag({ content: axe.source });
    const selector = "[data-kx-textarea-gallery]";
    for (const mode of ["light", "dark"]) {
      if (mode === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      await waitForVisualSettled(page, selector);
      const result = await page.evaluate(async (scope) => {
        const engine = (window as unknown as { axe: typeof axe }).axe;
        const { violations } = await engine.run({
          include: [
            scope,
            "[data-kx-textarea-controlled]",
            "[data-kx-textarea-reset]",
            "[data-kx-textarea-onclear]",
            "[data-kx-textarea-slots]",
          ],
        });
        return violations.map((violation) => ({
          id: violation.id,
          nodes: violation.nodes.map((node) => node.target),
        }));
      }, selector);
      expect(result, mode).toEqual([]);
    }
  });
});
