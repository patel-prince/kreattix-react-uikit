import { expect, test } from "@playwright/test";
import axe from "axe-core";

test("Flex direction modes and inline behavior render correctly", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Flex", exact: true }).click();
  const section = page.locator("[data-kx-flex-direction]");
  await expect(section).toBeVisible();
  for (const direction of ["row", "row-reverse", "column", "column-reverse"]) {
    await expect(section.locator(`[data-direction-sample="${direction}"]`)).toHaveCSS(
      "flex-direction",
      direction,
    );
  }
  await expect(section.locator('[data-direction-sample="default"]')).toHaveCSS(
    "flex-direction",
    "row",
  );
  await expect(section.locator('[data-inline-sample="false"]')).toHaveCSS("display", "flex");
  await expect(section.locator('[data-inline-sample="true"]')).toHaveCSS("display", "inline-flex");
});

test("nested responsive Flex direction does not inherit parent breakpoints", async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Flex", exact: true }).click();
  const parent = page.getByTestId("flex-responsive-parent");
  const child = page.getByTestId("flex-responsive-child");
  await expect(parent).toHaveCSS("flex-direction", "column-reverse");
  await expect(child).toHaveCSS("flex-direction", "row");
  await page.setViewportSize({ width: 768, height: 800 });
  await expect(parent).toHaveCSS("flex-direction", "row-reverse");
  await expect(child).toHaveCSS("flex-direction", "column");
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(child).toHaveCSS("flex-direction", "column");
});

test("all alignment and wrap variants use the intended CSS", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Flex", exact: true }).click();
  for (const [value, css] of [
    ["start", /^(flex|flow)-start$/],
    ["center", "center"],
    ["end", /^(flex|flow)-end$/],
    ["stretch", "stretch"],
    ["baseline", "baseline"],
  ]) {
    await expect(page.locator(`[data-align-sample="${value}"]`)).toHaveCSS("align-items", css);
  }
  for (const [value, css] of [
    ["start", /^(flex|flow)-start$/],
    ["center", "center"],
    ["end", /^(flex|flow)-end$/],
    ["between", "space-between"],
    ["around", "space-around"],
    ["evenly", "space-evenly"],
  ]) {
    await expect(page.locator(`[data-justify-sample="${value}"]`)).toHaveCSS(
      "justify-content",
      css,
    );
  }
  for (const wrap of ["nowrap", "wrap", "wrap-reverse"]) {
    await expect(page.locator(`[data-wrap-sample="${wrap}"]`)).toHaveCSS("flex-wrap", wrap);
  }
  await expect(page.getByTestId("flex-column-alignment")).toHaveCSS("flex-direction", "column");
  for (const value of [0, 1, 2, 3, 4, 5, 6, 8, 10, 12]) {
    const sample = page.locator(`[data-gap-sample="${value}"]`);
    await expect(sample).toHaveCSS("row-gap", `${value * 4}px`);
    await expect(sample).toHaveCSS("column-gap", `${value * 4}px`);
  }
  await expect(page.locator('[data-axis-gap="0"]')).toHaveCSS("row-gap", "16px");
  await expect(page.locator('[data-axis-gap="1"]')).toHaveCSS("column-gap", "16px");
  await expect(page.locator('[data-axis-gap="2"]')).toHaveCSS("row-gap", "4px");
  await expect(page.locator('[data-axis-gap="2"]')).toHaveCSS("column-gap", "16px");
  await expect(page.locator('[data-axis-gap="3"]')).toHaveCSS("row-gap", "0px");
  await expect(page.locator('[data-axis-gap="3"]')).toHaveCSS("column-gap", "12px");
});

test("responsive gap is isolated and explicit axis gaps override it", async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Flex", exact: true }).click();
  const layout = page.getByTestId("flex-responsive-layout");
  const child = page.getByTestId("flex-gap-child");
  await expect(page.getByTestId("flex-gap-parent")).toHaveCSS("column-gap", "24px");
  await expect(child).toHaveCSS("column-gap", "0px");
  for (const [width, direction, gap] of [
    [500, "column", "4px"],
    [576, "row", "8px"],
    [768, "row", "0px"],
    [1024, "row-reverse", "16px"],
    [1280, "row", "24px"],
  ] as const) {
    await page.setViewportSize({ width, height: 800 });
    await expect(layout).toHaveCSS("flex-direction", direction);
    await expect(layout).toHaveCSS("column-gap", gap);
    await expect(child).toHaveCSS("row-gap", "0px");
    await expect(child).toHaveCSS("column-gap", width < 768 ? "0px" : "16px");
  }
});

test("Flex.Item supports growth, shrinkage, basis, alignment and order", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Flex", exact: true }).click();
  const item = (label: string) => page.locator(`[data-item-sample=${JSON.stringify(label)}]`);
  await expect(item("grow={0}")).toHaveCSS("flex-grow", "0");
  await expect(item("grow / grow={1}")).toHaveCSS("flex-grow", "1");
  await expect(item("shrink={0}")).toHaveCSS("flex-shrink", "0");
  await expect(item("shrink / shrink={1}")).toHaveCSS("flex-shrink", "1");
  await expect(item('basis="auto"')).toHaveCSS("flex-basis", "auto");
  await expect(item("basis={0}")).toHaveCSS("flex-basis", "0px");
  await expect(item('basis="full"')).toHaveCSS("flex-basis", "100%");
  for (const [align, css] of [
    ["auto", "auto"],
    ["start", /^(flex|flow)-start$/],
    ["center", "center"],
    ["end", /^(flex|flow)-end$/],
    ["stretch", "stretch"],
    ["baseline", "baseline"],
  ]) {
    await expect(item(`alignSelf="${align}"`)).toHaveCSS("align-self", css);
  }
  await expect(item("order={-1}")).toHaveCSS("order", "-1");
  await expect(item("order={1}")).toHaveCSS("order", "1");
});

test("Flex examples and props tables are accessible in both themes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Flex", exact: true }).click();
  await page.addScriptTag({ content: axe.source });
  const check = async () => {
    for (const selector of [
      "[data-kx-flex-direction]",
      "[data-kx-flex-alignment]",
      "[data-kx-flex-gap]",
      "[data-kx-flex-responsive]",
      "[data-kx-flex-item]",
      "[data-kx-flex-content]",
      "[data-kx-flex-advanced-item]",
      "[data-kx-flex-advanced-responsive]",
      "[data-kx-flex-playground]",
      'table[aria-label="Flex Props"]',
      'table[aria-label="Flex.Item Props"]',
    ]) {
      await page.locator(selector).waitFor({ state: "attached" });
      const violations = await page.evaluate(async (selector) => {
        const node = document.querySelector(selector);
        if (!node) throw new Error("Missing example: " + selector);
        const results = await (window as unknown as { axe: typeof axe }).axe.run(node);
        return results.violations.map(({ id, nodes }) => ({
          id,
          nodes: nodes.map((node) => node.target.join(" ")),
        }));
      }, selector);
      expect(violations, selector).toEqual([]);
    }
  };
  await check();
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  // Match the docs shell?s 150 ms theme color transition before measuring contrast.
  await page.waitForTimeout(200);
  await check();
});

test("extended responsive layout and item ratios use the shared size scale", async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Flex", exact: true }).click();
  const layout = page.getByTestId("flex-responsive-all");
  const item = page.getByTestId("flex-responsive-item");
  await expect(layout).toHaveCSS("align-items", /^(flex|flow)-start$/);
  await expect(layout).toHaveCSS("justify-content", "center");
  await expect(layout).toHaveCSS("align-content", /^(flex|flow)-start$/);
  await expect(layout).toHaveCSS("flex-wrap", "wrap");
  await expect(layout).toHaveCSS("row-gap", "8px");
  await expect(layout).toHaveCSS("column-gap", "8px");
  await expect(item).toHaveCSS("flex-grow", "0");
  await expect(item).toHaveCSS("flex-shrink", "1");
  await expect(item).toHaveCSS("flex-basis", "64px");
  await page.setViewportSize({ width: 600, height: 800 });
  await expect(layout).toHaveCSS("row-gap", "4px");
  await page.setViewportSize({ width: 768, height: 800 });
  await expect(layout).toHaveCSS("align-items", "stretch");
  await expect(layout).toHaveCSS("justify-content", "space-between");
  await expect(layout).toHaveCSS("align-content", /^(flex|flow)-end$/);
  await expect(layout).toHaveCSS("flex-wrap", "wrap-reverse");
  await expect(layout).toHaveCSS("row-gap", "0px");
  await expect(layout).toHaveCSS("column-gap", "8px");
  await expect(item).toHaveCSS("flex-grow", "2");
  await expect(item).toHaveCSS("flex-shrink", "3");
  await expect(item).toHaveCSS("flex-basis", "50%");
  await expect(item).toHaveCSS("align-self", /^(flex|flow)-end$/);
  await page.setViewportSize({ width: 1024, height: 800 });
  await expect(layout).toHaveCSS("row-gap", "0px");
  await expect(layout).toHaveCSS("column-gap", "8px");
  await expect(page.locator('[data-basis-value="8"]')).toHaveCSS("flex-basis", "64px");
  await expect(page.locator('[data-basis-value="100"]')).toHaveCSS("flex-basis", "100px");
  await expect(page.locator('[data-basis-value="xs"]')).toHaveCSS("flex-basis", "480px");
  await expect(page.getByTestId("flex-grow-two")).toHaveCSS("flex-grow", "2");
  await expect(page.getByTestId("flex-shrink-three")).toHaveCSS("flex-shrink", "3");
  for (const [value, css] of [
    ["start", /^(flex|flow)-start$/],
    ["center", "center"],
    ["end", /^(flex|flow)-end$/],
    ["between", "space-between"],
    ["around", "space-around"],
    ["evenly", "space-evenly"],
    ["stretch", "stretch"],
  ] as const) {
    await expect(page.locator(`[data-align-content="${value}"]`)).toHaveCSS("align-content", css);
  }
});

test("compact Flex playground changes all categories and generates matching JSX", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  await page.getByRole("button", { name: "Flex", exact: true }).click();
  const section = page.locator("[data-kx-flex-playground]");
  const workspace = page.getByTestId("flex-playground-workspace");
  const height = (await workspace.boundingBox())!.height;
  await section.getByLabel("alignContent", { exact: true }).selectOption("between");
  await section.getByRole("button", { name: "Gap", exact: true }).click();
  await section.getByLabel("Flex breakpoint").selectOption("md");
  await section.getByLabel("rowGap", { exact: true }).selectOption("0");
  await section.getByRole("button", { name: "Flex.Item", exact: true }).click();
  await section.getByLabel("grow", { exact: true }).fill("2.5");
  await expect(page.locator('[data-playground-item="B"]')).toHaveCSS("flex-grow", "2.5");
  await section.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("flex-playground-code");
  await expect(code).toContainText('alignContent="between"');
  await expect(code).toContainText("rowGap={{ md: 0 }}");
  await expect(code).toContainText("grow={{ md: 2.5 }}");
  expect((await workspace.boundingBox())!.height).toBe(height);
});
