import { expect, test } from "@playwright/test";
import axe from "axe-core";

test("Stack direction, spacing and responsive layout use Flex styles", async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Stack", exact: true }).click();
  const sample = (id: string) => page.locator('[data-stack-sample="' + id + '"]');
  await expect(sample("direction-vertical")).toHaveCSS("flex-direction", "column");
  await expect(sample("direction-horizontal")).toHaveCSS("flex-direction", "row");
  await expect(sample("inline-false")).toHaveCSS("display", "flex");
  await expect(sample("inline-true")).toHaveCSS("display", "inline-flex");
  for (const g of [0, 1, 2, 3, 4, 5, 6, 8, 10, 12]) {
    await expect(sample("gap-" + g)).toHaveCSS("gap", g * 4 + "px");
  }
  await expect(sample("responsive-direction")).toHaveCSS("flex-direction", "column");
  await expect(sample("responsive-default")).toHaveCSS("flex-direction", "column");
  await expect(sample("responsive-gap")).toHaveCSS("gap", "0px");
  await expect(sample("responsive-align")).toHaveCSS("flex-wrap", "wrap");
  await page.setViewportSize({ width: 768, height: 800 });
  await expect(sample("responsive-direction")).toHaveCSS("flex-direction", "row");
  await expect(sample("responsive-default")).toHaveCSS("flex-direction", "column");
  await expect(sample("responsive-gap")).toHaveCSS("gap", "16px");
  await expect(sample("responsive-align")).toHaveCSS("align-items", "center");
  await expect(sample("responsive-align")).toHaveCSS("flex-wrap", "nowrap");
  await page.setViewportSize({ width: 1024, height: 800 });
  await expect(sample("responsive-default")).toHaveCSS("flex-direction", "row");
  await expect(sample("responsive-align")).toHaveCSS("justify-content", "space-between");
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(sample("responsive-gap")).toHaveCSS("gap", "32px");
  for (const value of ["nowrap", "wrap", "wrap-reverse"])
    await expect(sample("wrap-" + value)).toHaveCSS("flex-wrap", value);
  for (const value of ["center", "stretch", "baseline"])
    await expect(sample("align-" + value)).toHaveCSS("align-items", value);
  for (const value of ["between", "around", "evenly"]) {
    await expect(sample("justify-" + value)).toHaveCSS("justify-content", "space-" + value);
    await expect(sample("content-" + value)).toHaveCSS("align-content", "space-" + value);
  }
});

test("Stack dividers render only between items and playground generates JSX", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  await page.getByRole("button", { name: "Stack", exact: true }).click();
  for (const kind of ["text", "horizontal", "vertical"]) {
    const example = page.locator('[data-stack-divider="' + kind + '"]');
    await expect(example.locator("[data-kx-stack-divider]")).toHaveCount(2);
    await expect(example.locator("[data-kx-stack-divider]").first()).toBeVisible();
  }
  const section = page.locator("[data-kx-stack-playground]");
  const workspace = page.getByTestId("stack-playground-workspace");
  const height = (await workspace.boundingBox())!.height;
  await section.getByLabel("Stack breakpoint").selectOption("md");
  await section.getByLabel("direction", { exact: true }).selectOption("horizontal");
  await expect(page.getByTestId("stack-playground-preview")).toHaveCSS("flex-direction", "row");
  await section.getByRole("button", { name: "Gap and divider", exact: true }).click();
  await section.getByLabel("gap", { exact: true }).selectOption("0");
  await section.getByLabel("divider", { exact: true }).fill("|");
  await expect(
    page.getByTestId("stack-playground-preview").locator("[data-kx-stack-divider]"),
  ).toHaveCount(2);
  await section.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("stack-playground-code");
  await expect(code).toContainText('direction={{ xs: "vertical", md: "horizontal" }}');
  await expect(code).toContainText("gap={{ xs: 3, md: 0 }}");
  await expect(code).toContainText('divider="|"');
  await expect(code).toContainText("<Box");
  await expect(code).not.toContainText("Stack.Item");
  expect((await workspace.boundingBox())!.height).toBe(height);
});

test("Stack documentation and playground pass accessibility in both themes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Stack", exact: true }).click();
  await page.addScriptTag({ content: axe.source });
  async function check() {
    for (const selector of [
      "[data-kx-stack-playground]",
      "[data-kx-stack-direction]",
      "[data-kx-stack-gaps]",
      "[data-kx-stack-alignment]",
      "[data-kx-stack-dividers]",
      'table[aria-label="Stack Props"]',
    ]) {
      await page.locator(selector).waitFor({ state: "attached" });
      const result = await page.evaluate(async (selector) => {
        const node = document.querySelector(selector);
        if (!node) throw Error("Missing " + selector);
        const results = await (window as unknown as { axe: typeof axe }).axe.run(node);
        return results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target.join(" ")),
        }));
      }, selector);
      expect(result, selector).toEqual([]);
    }
  }
  await check();
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await page.waitForTimeout(200);
  await check();
});

test("Stack align-content demos contain two lines without overflow across viewport widths", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Stack", exact: true }).click();
  for (const width of [500, 768, 1024, 1280, 1536]) {
    await page.setViewportSize({ width, height: 800 });
    for (const value of ["start", "center", "end", "between", "around", "evenly", "stretch"]) {
      const sample = page.locator('[data-stack-sample="content-' + value + '"]');
      const geometry = await sample.evaluate((el) => {
        const frame = el.getBoundingClientRect();
        const children = Array.from(el.children).map((child) => child.getBoundingClientRect());
        return {
          lines: new Set(children.map((child) => Math.round(child.top))).size,
          contained: children.every(
            (child) =>
              child.top >= frame.top - 1 &&
              child.bottom <= frame.bottom + 1 &&
              child.left >= frame.left - 1 &&
              child.right <= frame.right + 1,
          ),
        };
      });
      expect(geometry, width + "px " + value).toEqual({ lines: 2, contained: true });
    }
  }
});
