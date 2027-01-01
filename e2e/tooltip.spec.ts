import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { relativeLuminance } from "../packages/ui/src/utils/color";

const COLORS = ["inverse", "primary", "success", "warning", "danger", "info", "neutral"];
const PRESETS = [
  "red",
  "volcano",
  "orange",
  "amber",
  "gold",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "geekblue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "magenta",
  "pink",
  "rose",
];
const VARIANTS = ["solid", "soft", "outline"];
const SIDES = ["top", "bottom", "left", "right"];
const ALIGNS = ["start", "center", "end"];
function active(page: Page, variant: string, color: string) {
  return page.locator(
    '[role="tooltip"][data-variant="' +
      variant +
      '"][data-color="' +
      color +
      '"]:not([data-ending-style])',
  );
}
async function paint(page: Page, variant: string, color: string, requireContrast = true) {
  const tip = active(page, variant, color);
  await expect(tip).toBeVisible();
  const styles = await tip.evaluate((node) => {
    const cs = getComputedStyle(node);
    const path = node.querySelector("svg path");
    return {
      bg: cs.backgroundColor,
      accent: cs.getPropertyValue("--kx-tooltip-accent").trim(),
      fg: cs.color,
      rim: cs.borderTopColor,
      arrow: path ? getComputedStyle(path).fill : null,
      arrowStroke: node.querySelector("svg path + path")
        ? getComputedStyle(node.querySelector("svg path + path")!).stroke
        : null,
    };
  });
  const expectedAccent =
    color === "inverse"
      ? undefined
      : color === "neutral"
        ? "var(--kx-text-muted)"
        : COLORS.includes(color)
          ? "var(--kx-" + color + ")"
          : "var(--kx-" + color + "-500)";
  if (expectedAccent)
    await expect(tip).toHaveAttribute("style", new RegExp(expectedAccent.replace(/[()]/g, "\\$&")));
  // Normalize the selected token as a computed color; the rim and the solid fill must match it.
  const accent = await tip.evaluate((node) => {
    const probe = document.createElement("span");
    probe.style.color = "var(--kx-tooltip-accent)";
    node.appendChild(probe);
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  });
  if (variant === "solid") expect(styles.bg).toBe(accent);
  if (variant === "outline") expect(styles.rim).toBe(accent);
  const bg = relativeLuminance(styles.bg);
  const fg = relativeLuminance(styles.fg);
  expect(bg, color + " " + variant + " background " + styles.bg).not.toBeNull();
  expect(fg, color + " " + variant + " text " + styles.fg).not.toBeNull();
  if (requireContrast)
    expect(
      (Math.max(bg!, fg!) + 0.05) / (Math.min(bg!, fg!) + 0.05),
      color + " " + variant + " text contrast",
    ).toBeGreaterThanOrEqual(4.49);
  expect(styles.arrow, color + " " + variant + " arrow fill").toEqual(styles.bg);
  if (variant === "outline") expect(styles.arrowStroke).toBe(styles.rim);
  return { ...styles, ratio: (Math.max(bg!, fg!) + 0.05) / (Math.min(bg!, fg!) + 0.05) };
}
test.describe("Tooltip production behavior", () => {
  test.describe.configure({ timeout: 180000 });
  test("inverse default, keyboard, hoverable popup, Escape and scoped accessibility", async ({
    page,
  }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tooltip");
    const trigger = page
      .locator("[data-kx-tooltip-playground]")
      .getByRole("button", { name: "Hover or focus me" });
    await expect(trigger).toBeVisible();
    await trigger.focus();
    const tip = active(page, "solid", "inverse");
    await expect(tip).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(tip).not.toBeVisible();
    await page
      .locator("[data-kx-tooltip-playground]")
      .getByRole("button", { name: "Reset", exact: true })
      .focus();
    await trigger.hover();
    await expect(tip).toBeVisible();
    expect(await paint(page, "solid", "inverse")).toMatchObject({
      bg: "rgb(0, 0, 0)",
      fg: "rgb(255, 255, 255)",
    });
    await expect(trigger).toHaveAttribute("aria-describedby", /.+/);
    await page.screenshot({ path: info.outputPath("tooltip-light-default.png") });
    await tip.hover();
    await expect(tip).toBeVisible();
    await trigger.focus();
    await page.keyboard.press("Escape");
    await expect(tip).not.toBeVisible();
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await trigger.hover();
    expect(await paint(page, "solid", "inverse")).toMatchObject({
      bg: "rgb(255, 255, 255)",
      fg: "rgb(0, 0, 0)",
    });
    await page.screenshot({ path: info.outputPath("tooltip-dark-default.png") });
    const findings = await page.evaluate(async (source) => {
      const script = document.createElement("script");
      script.textContent = source;
      document.head.appendChild(script);
      const result = await (window as unknown as { axe: typeof axe }).axe.run({
        include: [["[data-kx-tooltip-playground]"], ["[role=tooltip]"]],
      });
      return result.violations.map((v) => ({ id: v.id, impact: v.impact }));
    }, axe.source);
    expect(findings.filter((v) => v.impact === "critical" || v.impact === "serious")).toEqual([]);
  });
  for (const theme of ["light", "dark"] as const) {
    test(
      "all semantic and preset colors, variants and arrow contrast: " + theme,
      async ({ page }, info) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto("/tooltip");
        if (theme === "dark")
          await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        const lowContrast: string[] = [];
        for (const [group, colors] of [
          ["semantic", COLORS],
          ["preset", PRESETS],
        ] as const) {
          const softPaint = new Map<string, { bg: string; fg: string }>();
          for (const variant of VARIANTS) {
            const gallery = page.locator(
              '[data-kx-tooltip-gallery="' + group + '"] [data-demo="' + variant + '"]',
            );
            for (const color of colors) {
              await gallery.getByRole("button", { name: color, exact: true }).hover();
              const tip = active(page, variant, color);
              await expect(tip).toBeVisible();
              const result = await paint(
                page,
                variant,
                color,
                variant !== "solid" || color === "inverse",
              );
              if (variant === "solid") {
                expect(result.fg).toEqual(
                  theme === "light" ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)",
                );
                if (result.ratio < 4.5) lowContrast.push(color + ":" + result.ratio.toFixed(2));
              }
              if (variant === "soft") softPaint.set(color, { bg: result.bg, fg: result.fg });
              if (variant === "outline")
                expect({ bg: result.bg, fg: result.fg }).toEqual(softPaint.get(color));
              if (
                group === "semantic" &&
                ["primary", "danger", "success", "warning"].includes(color)
              )
                await page.screenshot({
                  path: info.outputPath(theme + "-" + variant + "-" + color + ".png"),
                });
            }
          }
          expect(new Set([...softPaint.values()].map((value) => value.bg)).size).toBe(
            colors.length,
          );
        }
        console.log(theme + " solid default below 4.5: " + lowContrast.join(", "));
        for (const color of ["primary", "warning", "pink", "success"]) {
          await page
            .locator('[data-kx-tooltip-gallery="auto"]')
            .getByRole("button", { name: color, exact: true })
            .hover();
          await expect
            .poll(async () => {
              const v = await active(page, "solid", color).evaluate((n) => ({
                bg: getComputedStyle(n).backgroundColor,
                fg: getComputedStyle(n).color,
              }));
              const bg = relativeLuminance(v.bg),
                fg = relativeLuminance(v.fg);
              return bg === null || fg === null
                ? 0
                : (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
            })
            .toBeGreaterThanOrEqual(4.49);
          await paint(page, "solid", color);
        }
      },
    );
  }
  test("logical RTL alignment and touch-accessible Field information", async ({
    page,
    browser,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tooltip");
    const rtl = page.locator('[data-demo="rtl"]');
    for (const dir of ["LTR", "RTL"]) {
      const button = rtl.getByRole("button", { name: dir, exact: true });
      await button.hover();
      // Neighboring hover targets can briefly overlap while the previous popup closes.
      // Measure the popup associated with this trigger, and verify the old one settles.
      await expect(button).toHaveAttribute("aria-describedby", /^kx-tooltip-/);
      const tooltipId = await button.getAttribute("aria-describedby");
      const tip = active(page, "solid", "inverse").and(page.locator(`[id="${tooltipId}"]`));
      await expect(tip).toBeVisible();
      await expect(active(page, "solid", "inverse")).toHaveCount(1);
      const a = await button.boundingBox(),
        p = await tip.boundingBox();
      expect(a).not.toBeNull();
      expect(p).not.toBeNull();
      expect(
        Math.abs(dir === "RTL" ? p!.x + p!.width - a!.x - a!.width : p!.x - a!.x),
      ).toBeLessThanOrEqual(2);
    }
    const context = await browser.newContext({
      hasTouch: true,
      isMobile: true,
      viewport: { width: 390, height: 844 },
    });
    try {
      const mobile = await context.newPage();
      await mobile.goto(new URL("/field", page.url()).href);
      const trigger = mobile.getByRole("button", { name: "Email information" }).first();
      await trigger.tap();
      await expect(mobile.getByText("Used for account updates.", { exact: true })).toBeVisible();
      await expect(trigger).toHaveAttribute("aria-describedby", /.+/);
    } finally {
      await context.close();
    }
  });
  test("playground behavior, delayed hover, click dismissal and controlled visibility", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tooltip");
    const playground = page.locator("[data-kx-tooltip-playground]");
    const trigger = playground.getByRole("button", { name: "Hover or focus me", exact: true });
    await playground.getByRole("button", { name: "Behavior", exact: true }).click();
    await playground.getByRole("spinbutton", { name: "delay", exact: true }).fill("800");
    await trigger.hover();
    await page.waitForTimeout(150);
    await expect(active(page, "solid", "inverse")).not.toBeVisible();
    await expect(active(page, "solid", "inverse")).toBeVisible();
    await trigger.click();
    await expect(active(page, "solid", "inverse")).not.toBeVisible();
    await playground.getByRole("button", { name: "Appearance", exact: true }).click();
    await playground.getByRole("combobox", { name: "color", exact: true }).selectOption("pink");
    await playground
      .getByRole("combobox", { name: "variant", exact: true })
      .selectOption("outline");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("tooltip-playground-code");
    await expect(code).toContainText('color="pink"');
    await expect(code).toContainText('variant="outline"');
    await expect(code).not.toContainText("textColor");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    // Shared Playground resets props without unexpectedly switching the code/preview tab.
    await expect(code).not.toContainText('color="pink"');
    await expect(code).not.toContainText('variant="outline"');
    await expect(code).not.toContainText("delay=");
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await expect(
      playground.getByRole("button", { name: "Hover or focus me", exact: true }),
    ).toBeVisible();
    const config = page.locator('[data-kx-tooltip-gallery="configuration"]');
    await config.getByRole("button", { name: "Open tooltip", exact: true }).click();
    await expect(page.getByRole("tooltip")).toHaveText("Controlled information");
    await config.getByRole("button", { name: "Close tooltip", exact: true }).click();
    await expect(page.getByText("Controlled information", { exact: true })).not.toBeVisible();
  });
  test("outline arrow joins on four sides", async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tooltip");
    const joins = page.locator('[data-demo="outline-joins"]');
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      for (const side of SIDES) {
        await joins.getByRole("button", { name: side + " outline", exact: true }).hover();
        const tip = active(page, "outline", "danger");
        await expect(tip).toBeVisible();
        await expect(tip).toHaveText("Danger outline " + side);
        await paint(page, "outline", "danger");
        await page.screenshot({ path: info.outputPath(theme + "-outline-" + side + ".png") });
      }
    }
  });
  test("placements, no arrow, disabled tooltip, reduced motion and mobile width", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tooltip");
    const placement = page.locator('[data-kx-tooltip-gallery="placement"]');
    for (const side of SIDES)
      for (const align of ALIGNS) {
        await placement.getByRole("button", { name: side + "-" + align, exact: true }).hover();
        const tip = active(page, "solid", "inverse").filter({ hasText: side + " - " + align });
        await expect(tip).toHaveText(side + " - " + align);
        await expect(active(page, "solid", "inverse")).toHaveCount(1);
        const box = await tip.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.x).toBeGreaterThanOrEqual(-1);
        expect(box!.y).toBeGreaterThanOrEqual(-1);
        expect(box!.x + box!.width).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
      }
    const configs = page.locator('[data-kx-tooltip-gallery="configuration"]');
    await configs.getByRole("button", { name: "No arrow", exact: true }).hover();
    const noArrow = active(page, "solid", "inverse").filter({ hasText: "No arrow" });
    await expect(noArrow).toHaveText("No arrow");
    await expect(active(page, "solid", "inverse")).toHaveCount(1);
    await expect(active(page, "solid", "inverse").locator("svg")).toHaveCount(0);
    await expect(active(page, "solid", "inverse")).toHaveCSS("transition-property", "none");
    await configs.getByRole("button", { name: "Disabled tooltip", exact: true }).hover();
    await expect(page.getByRole("tooltip")).toHaveCount(0);
    await page.setViewportSize({ width: 375, height: 812 });
    await configs.getByRole("button", { name: "Long content", exact: true }).hover();
    const tip = active(page, "solid", "inverse");
    await expect(tip).toBeVisible();
    const box = await tip.boundingBox();
    expect(box!.width).toBeLessThanOrEqual(181);
    expect(box!.x).toBeGreaterThanOrEqual(-1);
    expect(box!.x + box!.width).toBeLessThanOrEqual(376);
  });
});
