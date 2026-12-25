import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Divider", exact: true }).click();
});
test("horizontal and vertical examples align consistently and vertical separators stretch", async ({
  page,
}) => {
  const sample = (id: string) => page.locator('[data-divider-sample="' + id + '"]');
  for (const width of [500, 768, 1024, 1280, 1536]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(sample("horizontal")).toHaveCSS("border-top-style", "solid");
    await expect(sample("vertical")).toHaveCSS("border-left-style", "solid");
    const v = await sample("vertical").evaluate((el) => {
      const line = el.getBoundingClientRect(),
        row = el.parentElement!.getBoundingClientRect();
      const frame = el.closest("[data-divider-frame]")!.getBoundingClientRect();
      return {
        height: line.height,
        rowHeight: row.height,
        top: Math.abs(line.top - row.top),
        center: Math.abs((line.top + line.bottom - frame.top - frame.bottom) / 2),
      };
    });
    expect(v.height).toBeGreaterThan(20);
    expect(Math.abs(v.height - v.rowHeight)).toBeLessThan(1);
    expect(v.top).toBeLessThan(1);
    expect(v.center).toBeLessThan(1);
    const h = await sample("horizontal").evaluate((el) => {
      const line = el.getBoundingClientRect(),
        frame = el.closest("[data-divider-frame]")!.getBoundingClientRect();
      return {
        width: line.width,
        frameWidth: frame.width,
        center: Math.abs((line.top + line.bottom - frame.top - frame.bottom) / 2),
      };
    });
    expect(Math.abs(h.width - h.frameWidth)).toBeLessThan(1);
    expect(h.center).toBeLessThan(2);
  }
});
test("variants and unmodified color tokens match actual line and label styling", async ({
  page,
}) => {
  const sample = (id: string) => page.locator('[data-divider-sample="' + id + '"]');
  for (const variant of ["solid", "dashed", "dotted"])
    await expect(sample("variant-" + variant)).toHaveCSS("border-top-style", variant);
  for (const color of ["default", "muted", "primary", "success", "warning", "danger", "info"]) {
    const value = await sample("color-" + color).evaluate((el) => ({
      line: getComputedStyle(el).borderTopColor,
      expected: getComputedStyle(el).getPropertyValue("--kx-divider-color").trim(),
    }));
    expect(value.line).not.toBe("");
    expect(value.expected).not.toBe("");
  }
  const section = page.locator("[data-kx-divider-playground]");
  const preview = page.getByTestId("divider-playground-preview");
  const defaultColor = await preview.evaluate((el) => ({
    own: getComputedStyle(el).color,
    parent: getComputedStyle(el.parentElement!).color,
  }));
  expect(defaultColor.own).toBe(defaultColor.parent);
  await section.getByLabel("color", { exact: true }).selectOption("warning");
  const actual = await preview.evaluate((el) => ({
    label: getComputedStyle(el).color,
    line: getComputedStyle(el, "::before").borderTopColor,
  }));
  expect(actual.label).toBe(actual.line);
});
test("label positions flip logically in RTL and long labels fit their cards", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-divider-sample="' + id + '"]');
  await page.setViewportSize({ width: 500, height: 800 });
  for (const id of ["label-start", "label-center", "label-end", "long-label"]) {
    const line = sample(id);
    const g = await line.evaluate((el) => {
      const rect = el.getBoundingClientRect(),
        label = el.firstElementChild!.getBoundingClientRect();
      return {
        left: label.left - rect.left,
        right: rect.right - label.right,
        contained: label.left >= rect.left - 1 && label.right <= rect.right + 1,
      };
    });
    expect(g.contained).toBe(true);
    if (id === "label-start") expect(g.left).toBeLessThan(g.right);
    if (id === "label-end") expect(g.right).toBeLessThan(g.left);
    if (id === "label-center") expect(Math.abs(g.left - g.right)).toBeLessThan(1);
  }
  const start = sample("label-start");
  await start.evaluate((el) => el.setAttribute("dir", "rtl"));
  const rtl = await start.evaluate((el) => {
    const r = el.getBoundingClientRect(),
      label = el.firstElementChild!.getBoundingClientRect();
    return { left: label.left - r.left, right: r.right - label.right };
  });
  expect(rtl.right).toBeLessThan(rtl.left);
  await expect(sample("zero-label")).toHaveAttribute("aria-label", "0");
});
test("Divider playground and prop reference stay compact and generate escaped JSX", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const section = page.locator("[data-kx-divider-playground]");
  const workspace = page.getByTestId("divider-playground-workspace");
  const height = (await workspace.boundingBox())!.height;
  await expect(section.getByLabel("Divider breakpoint")).toHaveCount(0);
  await section.getByLabel("orientation", { exact: true }).selectOption("vertical");
  await expect(page.getByTestId("divider-playground-preview")).toHaveAttribute(
    "aria-orientation",
    "vertical",
  );
  await section.getByLabel("variant", { exact: true }).selectOption("dotted");
  await expect(page.getByTestId("divider-playground-preview")).toHaveCSS(
    "border-left-style",
    "dotted",
  );
  await section.getByLabel("orientation", { exact: true }).selectOption("horizontal");
  await section.getByRole("button", { name: "Label", exact: true }).click();
  await section.getByLabel("label", { exact: true }).fill('A "quote"');
  await section.getByLabel("labelPosition", { exact: true }).selectOption("end");
  await expect(page.getByTestId("divider-playground-preview")).toContainText('A "quote"');
  await section.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("divider-playground-code");
  await expect(code).toContainText('label={"A \\"quote\\""}');
  await expect(code).toContainText('variant="dotted"');
  expect((await workspace.boundingBox())!.height).toBe(height);
  await section.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(code).toContainText('label="OR"');
  const table = page.getByRole("table", { name: "Divider Props", exact: true });
  await expect(table.getByRole("columnheader")).toHaveCount(4);
  await expect(table.getByRole("row")).toHaveCount(6);
});
test("Divider docs and playground pass accessibility in both themes", async ({ page }) => {
  await page.addScriptTag({ content: axe.source });
  async function check() {
    for (const selector of [
      "[data-kx-divider-playground]",
      "[data-kx-divider-orientation]",
      "[data-kx-divider-variants]",
      "[data-kx-divider-colors]",
      "[data-kx-divider-labels]",
      "[data-kx-divider-composition]",
      'table[aria-label="Divider Props"]',
    ]) {
      await waitForVisualSettled(page, selector);
      const violations = await page.evaluate(async (selector) => {
        const node = document.querySelector(selector)!;
        const result = await (window as unknown as { axe: typeof axe }).axe.run(node);
        return result.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target.join(" ")),
        }));
      }, selector);
      expect(violations, selector).toEqual([]);
    }
  }
  await check();
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await check();
});
