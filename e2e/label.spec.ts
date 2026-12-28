import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { waitForVisualSettled } from "./settle-visuals";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Label", exact: true }).click();
});
test("Label preserves native form association, required marker and disabled control", async ({
  page,
}) => {
  const sample = (id: string) => page.locator('[data-label-sample="' + id + '"]');
  const email = page.getByRole("textbox", { name: "Email", exact: true });
  await sample("required").click();
  await expect(email).toBeFocused();
  await expect(email).toHaveAttribute("required", "");
  await expect(sample("required").getByText("*")).toHaveAttribute("aria-hidden", "true");
  expect(await sample("required").evaluate((el) => el.tagName)).toBe("LABEL");
  const disabled = page.getByRole("textbox", { name: "Username", exact: true });
  await expect(disabled).toBeDisabled();
  await expect(sample("disabled")).toHaveCSS("cursor", "not-allowed");
  const checkbox = page.getByRole("checkbox", { name: "Subscribe to updates" });
  await sample("wrapped").click({ position: { x: 55, y: 8 } });
  await expect(checkbox).toBeChecked();
  await expect(sample("long")).toHaveCSS("white-space", "normal");
});
test("Label sizes, responsive fallback and RTL", async ({ page }) => {
  const sample = (id: string) => page.locator('[data-label-sample="' + id + '"]');
  for (const [size, px] of [
    ["sm", 12],
    ["md", 14],
    ["lg", 16],
  ])
    await expect(sample("size-" + size)).toHaveCSS("font-size", px + "px");
  await expect(sample("size-md")).toHaveCSS("font-weight", "500");
  for (const title of ["Font family", "Text transform", "Line height", "Letter spacing"])
    await expect(page.getByRole("heading", { name: title, exact: true })).toHaveCount(1);
  await expect(sample("height-tight")).toHaveCSS("line-height", "17.5px");
  await expect(sample("height-normal")).toHaveCSS("line-height", "21px");
  await expect(sample("height-relaxed")).toHaveCSS("line-height", "24.5px");
  await expect(sample("spacing-tight")).toHaveCSS("letter-spacing", "-0.35px");
  await expect(sample("spacing-normal")).toHaveCSS("letter-spacing", "normal");
  await expect(sample("spacing-wide")).toHaveCSS("letter-spacing", "0.7px");
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(sample("responsive")).toHaveCSS("font-size", "12px");
  await expect(sample("responsive")).toHaveCSS("font-weight", "400");
  await expect(sample("fallback")).toHaveCSS("font-size", "14px");
  await expect(sample("fallback")).toHaveCSS("font-weight", "500");
  await page.setViewportSize({ width: 900, height: 800 });
  await expect(sample("responsive")).toHaveCSS("font-size", "16px");
  await expect(sample("responsive")).toHaveCSS("font-weight", "700");
  await expect(sample("responsive")).toHaveCSS("text-align", "end");
  await expect(sample("fallback")).toHaveCSS("font-size", "16px");
  await expect(sample("fallback")).toHaveCSS("font-weight", "600");
  await expect(sample("rtl-start")).toHaveCSS("direction", "rtl");
  await expect(sample("rtl-start")).toHaveCSS("text-align", "start");
  await expect(sample("rtl-end")).toHaveCSS("text-align", "end");
});
test("Label playground generates correct JSX and control states", async ({ page }) => {
  const playground = page.locator("[data-kx-label-playground]");
  await playground.getByLabel("size", { exact: true }).selectOption("lg");
  await playground.getByLabel("content", { exact: true }).fill("Your <email>");
  await playground.getByRole("button", { name: "Appearance & state", exact: true }).click();
  await playground.getByLabel("required", { exact: true }).selectOption("true");
  await playground.getByLabel("disabled", { exact: true }).selectOption("true");
  const preview = page.getByTestId("label-playground-preview");
  await expect(preview).toContainText("Your <email>");
  await expect(preview).toHaveCSS("font-size", "16px");
  const input = playground.getByRole("textbox", { name: "Your <email>" });
  await expect(input).toBeDisabled();
  await expect(input).toHaveAttribute("required", "");
  await playground.getByRole("button", { name: "Show Code", exact: true }).click();
  const code = page.getByTestId("label-playground-code");
  await expect(code).toContainText('size="lg"');
  await expect(code).toContainText('{"Your <email>"}');
  await expect(code).toContainText('<Input id="email" required disabled');
  const table = page.getByRole("table", { name: "Label Props", exact: true });
  await expect(table.getByRole("columnheader")).toHaveCount(4);
  await expect(table.getByRole("row")).toHaveCount(15);
});
test("Label indicator modes match native field state and playground code", async ({ page }) => {
  for (const [id, text, required] of [
    ["first-name", "First name*", true],
    ["middle-name", "Middle name", false],
    ["last-name", "Last name", true],
    ["phone", "Phone (optional)", false],
    ["address", "Address", true],
    ["apartment", "Apartment", false],
    ["company", "Company (not required)", false],
  ] as const) {
    const label = page.locator('label[for="label-indicator-' + id + '"]');
    await expect(label).toHaveText(text);
    const input = page.locator("#label-indicator-" + id);
    if (required) await expect(input).toHaveAttribute("required", "");
    else await expect(input).not.toHaveAttribute("required");
  }
  const phoneLabel = page.locator('label[for="label-indicator-phone"]');
  await phoneLabel.click();
  await expect(page.getByRole("textbox", { name: "Phone (optional)", exact: true })).toBeFocused();

  const playground = page.locator("[data-kx-label-playground]");
  await playground.getByRole("button", { name: "Appearance & state", exact: true }).click();
  const preview = page.getByTestId("label-playground-preview");
  await playground.getByLabel("indicator", { exact: true }).selectOption("optional");
  await expect(preview).toHaveText("Email address (optional)");
  await playground.getByLabel("optionalText", { exact: true }).fill("(custom)");
  await expect(preview).toHaveText("Email address (custom)");
  await playground.getByLabel("required", { exact: true }).selectOption("true");
  await expect(preview).toHaveText("Email address");
  await expect(
    playground.getByRole("textbox", { name: "Email address", exact: true }),
  ).toHaveAttribute("required", "");
  await playground.getByRole("button", { name: "Show Code", exact: true }).click();
  await expect(page.getByTestId("label-playground-code")).toContainText('indicator="optional"');
  await expect(page.getByTestId("label-playground-code")).toContainText('optionalText="(custom)"');
  await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
  await playground.getByLabel("indicator", { exact: true }).selectOption("required");
  await expect(preview.getByText("*")).toHaveAttribute("aria-hidden", "true");
  await playground.getByLabel("indicator", { exact: true }).selectOption("none");
  await expect(preview).toHaveText("Email address");
});

test("Label playground and reference accessibility in both themes", async ({ page }) => {
  await page.addScriptTag({ content: axe.source });
  const check = async () => {
    for (const selector of [
      "[data-kx-label-playground]",
      "[data-label-indicators]",
      'table[aria-label="Label Props"]',
    ]) {
      await waitForVisualSettled(page, selector);
      const violations = await page.evaluate(async (selector) => {
        const result = await (window as unknown as { axe: typeof axe }).axe.run(
          document.querySelector(selector)!,
        );
        return result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
      }, selector);
      expect(violations).toEqual([]);
    }
  };
  await check();
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await check();
});
