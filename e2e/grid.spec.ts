import { expect, test } from "@playwright/test";
import axe from "axe-core";

test("Grid columns and rows support every track count", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  for (let count = 1; count <= 12; count++) {
    const col = page.locator(`[data-grid-columns="${count}"]`);
    const row = page.locator(`[data-grid-rows="${count}"]`);
    const cols = await col.evaluate(
      (el) => getComputedStyle(el).gridTemplateColumns.split(/\s+/).length,
    );
    const rows = await row.evaluate(
      (el) => getComputedStyle(el).gridTemplateRows.split(/\s+/).length,
    );
    expect(cols).toBe(count);
    expect(rows).toBe(count);
  }
});
test("nested responsive grid owns its columns and rows independently", async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  const parent = page.getByTestId("grid-track-parent"),
    child = page.getByTestId("grid-track-child");
  const columns = (el: Element) => getComputedStyle(el).gridTemplateColumns.split(/\s+/).length;
  expect(await parent.evaluate(columns)).toBe(2);
  expect(await child.evaluate(columns)).toBe(1);
  await page.setViewportSize({ width: 600, height: 800 });
  expect(await parent.evaluate(columns)).toBe(3);
  expect(await child.evaluate(columns)).toBe(1);
  await page.setViewportSize({ width: 768, height: 800 });
  expect(await child.evaluate(columns)).toBe(2);
});

test("Grid flow, inline, alignment and axis gaps render correctly", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  for (const [name, value] of [
    ["row", "row"],
    ["col", "column"],
    ["dense", "dense"],
    ["row-dense", "dense"],
    ["col-dense", "column dense"],
  ]) {
    const el = page.locator(`[data-grid-flow="${name}"]`);
    if (name === "row-dense") await expect(el).toHaveCSS("grid-auto-flow", /^(row )?dense$/);
    else await expect(el).toHaveCSS("grid-auto-flow", value);
  }
  await expect(page.locator('[data-grid-inline="false"]')).toHaveCSS("display", "grid");
  await expect(page.locator('[data-grid-inline="true"]')).toHaveCSS("display", "inline-grid");
  for (const v of ["start", "center", "end", "stretch"]) {
    await expect(page.locator(`[data-grid-align="${v}"]`)).toHaveCSS("align-items", v);
    await expect(page.locator(`[data-grid-justify="${v}"]`)).toHaveCSS("justify-items", v);
  }
  for (const n of [0, 1, 2, 3, 4, 5, 6, 8, 10, 12]) {
    await expect(page.locator(`[data-grid-gap="${n}"]`)).toHaveCSS("row-gap", n * 4 + "px");
    await expect(page.locator(`[data-grid-gap="${n}"]`)).toHaveCSS("column-gap", n * 4 + "px");
  }
  await expect(page.locator('[data-grid-axis-gap="0"]')).toHaveCSS("row-gap", "16px");
  await expect(page.locator('[data-grid-axis-gap="1"]')).toHaveCSS("column-gap", "16px");
  await expect(page.locator('[data-grid-axis-gap="3"]')).toHaveCSS("row-gap", "0px");
  await expect(page.locator('[data-grid-axis-gap="3"]')).toHaveCSS("column-gap", "12px");
});

test("responsive Grid layout, nested gap isolation and item spans", async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  const layout = page.getByTestId("grid-responsive-layout"),
    child = page.getByTestId("grid-gap-child"),
    item = page.getByTestId("grid-responsive-item");
  await expect(layout).toHaveCSS("grid-auto-flow", "row");
  await expect(layout).toHaveCSS("row-gap", "8px");
  await expect(child).toHaveCSS("column-gap", "0px");
  await expect(item).toHaveCSS("grid-column-start", "span 1");
  await page.setViewportSize({ width: 600, height: 800 });
  await expect(layout).toHaveCSS("row-gap", "4px");
  await page.setViewportSize({ width: 768, height: 800 });
  await expect(layout).toHaveCSS("grid-auto-flow", "column");
  await expect(layout).toHaveCSS("align-items", "stretch");
  await expect(layout).toHaveCSS("justify-items", "end");
  await expect(layout).toHaveCSS("row-gap", "0px");
  await expect(layout).toHaveCSS("column-gap", "8px");
  await expect(child).toHaveCSS("column-gap", "16px");
  await expect(child).toHaveCSS("row-gap", "0px");
  await expect(item).toHaveCSS("grid-column-start", "span 2");
  await expect(item).toHaveCSS("grid-row-start", "span 2");
  await page.setViewportSize({ width: 1024, height: 800 });
  await expect(layout).toHaveCSS("row-gap", "0px");
  await expect(layout).toHaveCSS("column-gap", "8px");
  for (let span = 1; span <= 12; span++) {
    await expect(page.locator(`[data-grid-col-span="${span}"]`)).toHaveCSS(
      "grid-column-start",
      "span " + span,
    );
    await expect(page.locator(`[data-grid-row-span="${span}"]`)).toHaveCSS(
      "grid-row-start",
      "span " + span,
    );
  }
  await expect(page.locator('[data-grid-col-span="full"]')).toHaveCSS("grid-column-end", "-1");
  await expect(page.locator('[data-grid-row-span="full"]')).toHaveCSS("grid-row-end", "-1");
});

test("Grid Playground includes every own prop and preserves compact workspace", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  const section = page.locator("[data-kx-grid-playground]");
  const workspace = page.getByTestId("grid-playground-workspace");
  const height = (await workspace.boundingBox())!.height;
  await section.getByLabel("rows", { exact: true }).selectOption("4");
  await section.getByLabel("columns", { exact: true }).selectOption("12");
  await section.getByRole("button", { name: "Gap", exact: true }).click();
  await section.getByLabel("Grid breakpoint").selectOption("md");
  await section.getByLabel("rowGap", { exact: true }).selectOption("0");
  await section.getByRole("button", { name: "Grid.Item", exact: true }).click();
  await section.getByLabel("colSpan", { exact: true }).selectOption("2");
  await expect(page.locator('[data-grid-playground-item="B"]')).toHaveCSS(
    "grid-column-start",
    "span 2",
  );
  await section.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("grid-playground-code");
  await expect(code).toContainText("rows={4}");
  await expect(code).toContainText("columns={12}");
  await expect(code).toContainText("rowGap={{ md: 0 }}");
  await expect(code).toContainText("colSpan={{ md: 2 }}");
  expect((await workspace.boundingBox())!.height).toBe(height);
});

test("Grid examples, playground and props tables pass accessibility in both themes", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  await page.addScriptTag({ content: axe.source });
  const check = async () => {
    for (const selector of [
      "[data-kx-grid-playground]",
      "[data-kx-grid-tracks]",
      "[data-kx-grid-flow]",
      "[data-kx-grid-alignment]",
      "[data-kx-grid-gaps]",
      "[data-kx-grid-responsive]",
      "[data-kx-grid-item]",
      "[data-kx-grid-advanced]",
      "[data-kx-grid-advanced-item]",
      'table[aria-label="Grid Props"]',
      'table[aria-label="Grid.Item Props"]',
    ]) {
      await page.locator(selector).waitFor({ state: "attached" });
      const violations = await page.evaluate(async (selector) => {
        const node = document.querySelector(selector);
        if (!node) throw Error("Missing " + selector);
        const result = await (window as unknown as { axe: typeof axe }).axe.run(node);
        return result.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target.join(" ")),
        }));
      }, selector);
      expect(violations, selector).toEqual([]);
    }
  };
  await check();
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await page.waitForTimeout(200);
  await check();
});

test("advanced Grid tracks, placement, alignment and responsive playground controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 500, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  await expect(page.getByTestId("grid-auto-rows")).toHaveCSS("grid-auto-rows", "32px");
  await expect(page.getByTestId("grid-auto-columns")).toHaveCSS("grid-auto-columns", "48px");
  await expect(page.locator('[data-grid-template="templateColumns:80px 1fr"]')).toHaveCSS(
    "grid-template-columns",
    /^80px /,
  );
  for (const value of ["start", "center", "end", "stretch", "between", "around", "evenly"]) {
    const css = ["between", "around", "evenly"].includes(value) ? "space-" + value : value;
    await expect(page.locator('[data-grid-content="alignContent:' + value + '"]')).toHaveCSS(
      "align-content",
      css,
    );
    await expect(page.locator('[data-grid-content="justifyContent:' + value + '"]')).toHaveCSS(
      "justify-content",
      css,
    );
  }
  for (const value of ["auto", "start", "center", "end", "stretch"]) {
    await expect(page.locator('[data-grid-self="alignSelf:' + value + '"]')).toHaveCSS(
      "align-self",
      value,
    );
    await expect(page.locator('[data-grid-self="justifySelf:' + value + '"]')).toHaveCSS(
      "justify-self",
      value,
    );
  }
  const item = page.getByTestId("grid-explicit-item");
  await expect(item).toHaveCSS("grid-column-start", "2");
  await expect(item).toHaveCSS("grid-column-end", "4");
  await expect(item).toHaveCSS("grid-row-start", "2");
  await expect(item).toHaveCSS("grid-row-end", "4");
  const responsive = page.getByTestId("grid-placement-responsive");
  await expect(responsive).toHaveCSS("grid-column-start", "1");
  await expect(responsive).toHaveCSS("grid-column-end", "span 2");
  await page.setViewportSize({ width: 1024, height: 800 });
  await expect(responsive).toHaveCSS("grid-column-start", "2");
  await expect(responsive).toHaveCSS("grid-row-end", "span 2");
  const section = page.locator("[data-kx-grid-playground]");
  await section.getByRole("button", { name: "Tracks", exact: true }).click();
  await section.getByLabel("templateColumns", { exact: true }).fill("80px 1fr");
  await expect(page.getByTestId("grid-playground-preview")).toHaveCSS(
    "grid-template-columns",
    /^80px /,
  );
  await section.getByRole("button", { name: "Grid.Item", exact: true }).click();
  await section.getByLabel("colStart", { exact: true }).selectOption("2");
  await section.getByLabel("justifySelf", { exact: true }).selectOption("end");
  await expect(page.locator('[data-grid-playground-item="B"]')).toHaveCSS("grid-column-start", "2");
  await expect(page.locator('[data-grid-playground-item="B"]')).toHaveCSS("justify-self", "end");
  await section.getByRole("button", { name: "Show Code", exact: true }).click();
  await expect(page.getByTestId("grid-playground-code")).toContainText(
    'templateColumns="80px 1fr"',
  );
  await expect(page.getByTestId("grid-playground-code")).toContainText("colStart={2}");
});
