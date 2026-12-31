import { expect, test } from "@playwright/test";
import axe from "axe-core";

test.describe("Select in a real browser", () => {
  test.describe.configure({ timeout: 90000 });
  test.beforeEach(async ({ page }) => {
    await page.goto("/select");
    await expect(page.locator("[data-kx-select-playground]")).toBeVisible();
  });

  test("shared default-first playground selects, resets, and generates matching JSX", async ({
    page,
  }) => {
    const playground = page.locator("[data-kx-select-playground]");
    const trigger = playground.getByRole("combobox", { name: "Framework" });
    await expect(trigger).toHaveText(/Select\.\.\./);
    await expect(trigger).toHaveClass(/variant-outline/);
    await trigger.click();
    await page.getByRole("option", { name: "Vue", exact: true }).click();
    await expect(trigger).toHaveText(/Vue/);
    await playground.getByLabel("variant", { exact: true }).selectOption("filled");
    await expect(trigger).toHaveClass(/variant-filled/);
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("select-playground-code");
    await expect(code).toContainText('variant="filled"');
    await expect(code).toContainText('aria-label="Framework"');
    await expect(code).toContainText("const options = [");
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(trigger).toHaveText(/Select\.\.\./);
    await expect(trigger).toHaveClass(/variant-outline/);
  });

  test("keyboard navigation, typeahead, disabled options and focus restoration", async ({
    page,
  }) => {
    const trigger = page.getByRole("combobox", { name: "Keyboard framework", exact: true });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(page.getByRole("option", { name: "Angular", exact: true })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await page.keyboard.type("vue");
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveText(/Vue/);
    await expect(trigger).toBeFocused();
    await page.keyboard.press("Space");
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("native form serializes selected values, resets visibly and respects read-only/disabled", async ({
    page,
  }) => {
    const form = page.locator("[data-kx-select-form]");
    const framework = form.getByRole("combobox", { name: "Framework (required)" });
    await expect(framework).toHaveAttribute("aria-required", "true");
    await framework.click();
    await page.getByRole("option", { name: "Vue", exact: true }).click();
    await form.getByRole("button", { name: "Submit" }).click();
    await expect(form.getByRole("status")).toHaveText("Submitted: vue");
    await form.getByRole("button", { name: "Reset" }).click();
    await expect(form.getByRole("status")).toHaveText("Submitted: Not submitted");
    await expect(framework).toHaveText(/React/);
    const controlled = page.getByRole("combobox", { name: "Controlled framework" });
    await page
      .locator("[data-kx-select-states]")
      .getByRole("button", { name: "Clear selection" })
      .click();
    await expect(controlled).toHaveText(/Select\.\.\./);
    await expect(page.getByRole("combobox", { name: "Disabled select" })).toBeDisabled();
    const readOnly = page.getByRole("combobox", { name: "Read-only select" });
    await expect(readOnly).toHaveAttribute("aria-readonly", "true");
    await readOnly.focus();
    await page.keyboard.press("ArrowDown");
    if (await page.getByRole("listbox").isVisible()) {
      await page.getByRole("option", { name: "React", exact: true }).click();
      await page.keyboard.press("Escape");
    }
    await expect(readOnly).toHaveText(/Vue/);
  });

  test("responsive and RTL popup stays within viewport and preserves accessible content", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const workspace = page.getByTestId("select-playground-workspace");
    const layout = await workspace.evaluate((node) => {
      const [preview, controls] = Array.from(node.children).map((el) => el.getBoundingClientRect());
      return {
        stacked: controls.top >= preview.bottom - 1,
        fits: node.scrollWidth <= node.clientWidth + 1,
      };
    });
    expect(layout).toEqual({ stacked: true, fits: true });
    const narrow = page.getByRole("combobox", { name: "Narrow framework" });
    expect((await narrow.boundingBox())!.width).toBeLessThanOrEqual(121);
    await narrow.click();
    const listbox = page.getByRole("listbox");
    await expect(listbox).toBeVisible();
    const bounds = (await listbox.boundingBox())!;
    expect(bounds.x).toBeGreaterThanOrEqual(-1);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(391);
    await page.keyboard.press("Escape");
    const rtl = page.getByRole("combobox", { name: "RTL framework" });
    await rtl.click();
    expect(await listbox.evaluate((node) => getComputedStyle(node).direction)).toBe("rtl");
    await page.keyboard.press("Escape");
  });

  test("Select examples and open options pass axe in light and dark", async ({ page }) => {
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        await page.waitForTimeout(200);
      }
      const violations = await page.evaluate(async () => {
        const checker = (window as unknown as { axe: typeof axe }).axe;
        const selectors = [
          "[data-kx-select-playground]",
          "[data-kx-select-variants]",
          "[data-kx-select-states]",
          "[data-kx-select-form]",
          "[data-kx-select-keyboard]",
        ];
        const results = await checker.run({ include: selectors });
        return results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
      });
      expect(violations).toEqual([]);
      await page.getByRole("combobox", { name: "Keyboard framework", exact: true }).click();
      const listbox = page.getByRole("listbox");
      await expect(listbox).toBeVisible();
      const openViolations = await listbox.evaluate(async (node) => {
        const checker = (window as unknown as { axe: typeof axe }).axe;
        const result = await checker.run(node);
        return result.violations.map((v) => v.id);
      });
      expect(openViolations).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(listbox).toBeHidden();
    }
  });

  test("clearable, grouped custom options and multiple native values", async ({ page }) => {
    const advanced = page.locator("[data-kx-select-advanced]");
    const clearable = advanced.getByRole("combobox", { name: "Clearable framework" });
    const clear = advanced.getByRole("button", { name: "Clear selection" }).first();
    const geometry = await clearable.evaluate((trigger) => {
      const marker = trigger.parentElement!.querySelector("button[aria-label='Clear selection']")!;
      const icon = trigger.querySelector("svg")!;
      const a = marker.getBoundingClientRect();
      const b = icon.getBoundingClientRect();
      return a.right <= b.left + 1 || b.right <= a.left + 1;
    });
    expect(geometry).toBe(true);
    await clear.click();
    await expect(clearable).toHaveText(/Select\.\.\./);
    await expect(clearable).toBeFocused();
    const grouped = advanced.getByRole("combobox", { name: "Grouped frameworks" });
    await grouped.click();
    await expect(page.getByRole("group", { name: "Frontend libraries" })).toBeVisible();
    await expect(page.getByRole("option", { name: /React/ })).toContainText("JavaScript framework");
    await page.keyboard.type("vue");
    await page.keyboard.press("Enter");
    await expect(grouped).toHaveText(/Vue/);
    const multiple = advanced.getByRole("combobox", { name: "Multiple frameworks" });
    await expect(multiple).toHaveText(/React \+1/);
    await multiple.click();
    await expect(page.getByRole("listbox")).toHaveAttribute("aria-multiselectable", "true");
    await page.getByRole("option", { name: "Svelte", exact: true }).click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(multiple).toHaveText(/React \+2/);
    await page.keyboard.press("Escape");
    await advanced.getByRole("button", { name: "Submit multiple" }).click();
    await expect(advanced.getByRole("status")).toHaveText("Submitted: react, vue, svelte");
    await advanced.getByRole("button", { name: "Clear selection" }).click();
    await expect(multiple).toHaveText(/Select\.\.\./);
    await advanced.getByRole("button", { name: "Reset multiple" }).click();
    await expect(multiple).toHaveText(/React \+1/);
  });

  test("multiple playground renders array JSX and advanced examples retain contrast and accessibility", async ({
    page,
  }) => {
    const playground = page.locator("[data-kx-select-playground]");
    await playground.getByRole("button", { name: "Content", exact: true }).click();
    await playground.getByLabel("multiple", { exact: true }).selectOption("true");
    await playground.getByLabel("defaultValue", { exact: true }).selectOption("react");
    await playground.getByLabel("clearable", { exact: true }).selectOption("true");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("select-playground-code");
    await expect(code).toContainText("multiple");
    await expect(code).toContainText('defaultValue={["react"]}');
    await expect(code).toContainText("clearable");
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await expect(playground.getByRole("combobox", { name: "Framework" })).toHaveText(/React/);
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        await page.waitForTimeout(200);
      }
      const violations = await page.evaluate(async () => {
        const checker = (window as unknown as { axe: typeof axe }).axe;
        const result = await checker.run(document.querySelector("[data-kx-select-advanced]")!);
        return result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
      });
      expect(violations).toEqual([]);
      await page.getByRole("combobox", { name: "Grouped frameworks" }).click();
      const listbox = page.getByRole("listbox");
      await expect(listbox).toBeVisible();
      const open = await listbox.evaluate(async (node) => {
        const checker = (window as unknown as { axe: typeof axe }).axe;
        const result = await checker.run(node);
        return result.violations.map((v) => v.id);
      });
      expect(open).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(listbox).toBeHidden();
    }
  });

  test("multiple label summary thresholds, native min validation and max cap without trapping deselection", async ({
    page,
  }) => {
    const examples = page.locator("[data-kx-select-visible-count]");
    await expect(examples.getByRole("combobox", { name: "Default visible labels" })).toContainText(
      "React +2",
    );
    const two = examples.getByRole("combobox", { name: "Two visible labels" });
    await expect(two).toContainText("React, Vue +1");
    await expect(two.locator("[title]")).toHaveAttribute("title", "React, Vue, Svelte");
    await expect(examples.getByRole("combobox", { name: "Count only" })).toContainText(
      "3 selected",
    );
    await two.click();
    await expect(page.getByRole("option", { name: "Svelte" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await page.keyboard.press("Escape");

    const limited = page.locator("[data-kx-select-limits]");
    const trigger = limited.getByRole("combobox", { name: "Limited frameworks" });
    const form = limited.locator("form");
    const valid = () => form.evaluate((node) => (node as HTMLFormElement).checkValidity());
    expect(await valid()).toBe(true);
    await limited.getByRole("button", { name: "Clear selection" }).click();
    expect(await valid()).toBe(false);
    await expect(trigger).toHaveAttribute("aria-invalid", "true");
    await expect(trigger).toHaveAccessibleDescription(/Select at least 1 option/);
    await limited.getByRole("button", { name: "Submit limited" }).click();
    await expect(limited.locator("[data-demo=limited-result]")).toHaveText(
      "Submitted: Not submitted",
    );
    await trigger.click();
    await page.getByRole("option", { name: "React", exact: true }).click();
    await page.getByRole("option", { name: "Vue", exact: true }).click();
    const svelte = page.getByRole("option", { name: "Svelte", exact: true });
    await expect(svelte).toHaveAttribute("aria-disabled", "true");
    await expect(page.getByRole("option", { name: "Vue", exact: true })).not.toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await page.getByRole("option", { name: "Vue", exact: true }).click();
    await expect(svelte).not.toHaveAttribute("aria-disabled", "true");
    await svelte.click();
    await expect(page.getByRole("option", { name: "Vue", exact: true })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await page.keyboard.press("Escape");
    expect(await valid()).toBe(true);
    await limited.getByRole("button", { name: "Submit limited" }).click();
    await expect(limited.locator("[data-demo=limited-result]")).toHaveText(
      "Submitted: react, svelte",
    );
    await limited.getByRole("button", { name: "Reset limited" }).click();
    await expect(trigger).toHaveText(/React/);
  });

  test("multiple bounds and visible count generate exact Playground JSX", async ({ page }) => {
    const playground = page.locator("[data-kx-select-playground]");
    await playground.getByRole("button", { name: "Content", exact: true }).click();
    await playground.getByLabel("multiple", { exact: true }).selectOption("true");
    await playground.getByLabel("maxVisibleValues", { exact: true }).fill("2");
    await playground.getByLabel("minSelectedValues", { exact: true }).fill("1");
    await playground.getByLabel("maxSelectedValues", { exact: true }).fill("3");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("select-playground-code");
    await expect(code).toContainText("maxVisibleValues={2}");
    await expect(code).toContainText("minSelectedValues={1}");
    await expect(code).toContainText("maxSelectedValues={3}");
  });
});
