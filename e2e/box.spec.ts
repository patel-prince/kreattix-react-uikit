import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { openBoxPage } from "./box-helpers";

async function loadAxe(page: Page) {
  await page.addScriptTag({ content: axe.source });
}

async function runAxe(page: Page, selector: string, options?: { contrastOnly?: boolean }) {
  return page.evaluate(
    async ({ selector, contrastOnly }) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Element not found: ${selector}`);
      // axe-core is loaded into the page by loadAxe above.
      const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
      const results = await axeGlobal.run(
        element,
        contrastOnly ? { runOnly: { type: "rule", values: ["color-contrast"] } } : undefined,
      );
      return results.violations.map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((node) => node.target.join(" ")),
        rawSwatchesOnly: item.nodes.every((node) => {
          const target = document.querySelector(node.target.join(" "));
          return Boolean(target?.closest("[data-raw-color-swatch]"));
        }),
      }));
    },
    { selector, contrastOnly: options?.contrastOnly ?? false },
  );
}

test.describe("Box in a real browser", () => {
  test("has no axe violations outside the documented raw color swatches", async ({ page }) => {
    await openBoxPage(page);
    await loadAxe(page);
    for (const selector of [
      "[data-kx-box-playground]",
      "[data-kx-box-spacing]",
      "[data-kx-box-surfaces]",
      "[data-kx-box-borders]",
      "[data-kx-box-sizes]",
      "[data-kx-box-display]",
      "[data-kx-box-position]",
      "[data-kx-box-as]",
      "[data-kx-box-a11y]",
    ]) {
      const violations = await runAxe(page, selector);
      // Raw swatches deliberately demonstrate exact hues, including insufficient contrast.
      // Real text, accessible -text variants, and all other examples must remain compliant.
      expect(
        violations.filter((item) => !(item.id === "color-contrast" && item.rawSwatchesOnly)),
      ).toEqual([]);
    }
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await page.waitForTimeout(200);
    for (const selector of ["[data-kx-box-playground]", "[data-kx-box-as]", "[data-kx-box-a11y]"]) {
      expect(await runAxe(page, selector)).toEqual([]);
    }
  });

  test("playground covers every Box prop with a compact workspace and live responsive JSX", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await openBoxPage(page);
    const playground = page.locator("[data-kx-box-playground]");
    const preview = page.getByTestId("box-playground-preview");
    const workspace = page.getByTestId("box-playground-workspace");
    await expect(preview).toBeVisible();
    const height = (await workspace.boundingBox())?.height;
    expect(height).toBeLessThan(450);
    expect(
      await playground.evaluate((el) => el.getBoundingClientRect().bottom <= window.innerHeight),
    ).toBe(true);
    const names = new Set<string>();
    for (const group of [
      "Appearance",
      "Spacing",
      "Border",
      "Size & overflow",
      "Display",
      "Position",
      "Semantics",
    ]) {
      await playground.getByRole("button", { name: group, exact: true }).click();
      for (const prop of await playground
        .locator("[data-playground-prop]")
        .evaluateAll((elements) => elements.map((el) => el.getAttribute("data-playground-prop")))) {
        if (prop) names.add(prop);
      }
      expect((await workspace.boundingBox())?.height).toBe(height);
    }
    expect(names.size).toBe(55);
    await playground.getByRole("button", { name: "Spacing", exact: true }).click();
    const controls = playground.getByRole("region", { name: "Spacing controls" });
    expect(await controls.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
    await playground.getByLabel("p", { exact: true }).selectOption("0");
    await playground.getByLabel("Responsive breakpoint").selectOption("md");
    await playground.getByLabel("p", { exact: true }).selectOption("6");
    await expect(preview).toHaveCSS("padding-top", "24px");
    await page.setViewportSize({ width: 600, height: 720 });
    await expect(preview).toHaveCSS("padding-top", "0px");
    const narrowHeight = (await workspace.boundingBox())?.height;
    expect(
      await playground.evaluate((el) => el.getBoundingClientRect().height < window.innerHeight),
    ).toBe(true);
    await playground.getByRole("button", { name: "Show code" }).click();
    expect((await workspace.boundingBox())?.height).toBe(narrowHeight);
    await expect(page.getByTestId("box-playground-code")).toContainText("p={{ xs: 0, md: 6 }}");
    const codeView = page.getByTestId("box-playground-code");
    expect(await codeView.locator(".token").count()).toBeGreaterThan(0);
    await expect(codeView).toHaveCSS("background-color", "rgb(30, 30, 30)");
    await playground.getByRole("button", { name: "Show preview" }).click();
    await page.setViewportSize({ width: 1280, height: 720 });
    await playground.getByRole("button", { name: "Clear", exact: true }).click();
    await playground.getByRole("button", { name: "Semantics", exact: true }).click();
    await playground.getByLabel("as", { exact: true }).selectOption("span");
    await playground.locator('[data-playground-prop="asChild"] input').check();
    await playground.getByLabel("children", { exact: true }).fill("Slotted playground");
    await expect(preview).toHaveText("Slotted playground");
    expect(await preview.evaluate((el) => el.tagName)).toBe("SPAN");
    await playground.getByRole("button", { name: "Show code" }).click();
    await expect(page.getByTestId("box-playground-code")).toContainText("asChild");
    await expect(page.getByTestId("box-playground-code")).toContainText("Slotted playground");
  });

  test("readable appearance tokens keep contrast in both themes; raw swatches are documented", async ({
    page,
  }) => {
    await openBoxPage(page);
    await loadAxe(page);
    const violations = await runAxe(page, "[data-kx-box-surfaces]", { contrastOnly: true });
    expect(
      violations.filter((item) => !(item.id === "color-contrast" && item.rawSwatchesOnly)),
    ).toEqual([]);
    const inverse = page.locator('[data-appearance-color="inverse"] [data-appearance-sample]');
    const text = page.locator('[data-appearance-color="text"] [data-appearance-sample]');
    const inversePair = () =>
      inverse.evaluate((element) => {
        const style = getComputedStyle(element);
        return { color: style.color, background: style.backgroundColor };
      });
    const checkPair = async () => {
      const pair = await inversePair();
      expect(pair.color).toBe(
        await text.evaluate((element) => getComputedStyle(element).backgroundColor),
      );
      expect(pair.background).toBe(
        await text.evaluate((element) => getComputedStyle(element).color),
      );
      for (const value of ["primary", "success", "warning", "danger", "info"]) {
        const swatch = page.locator(`[data-appearance-color="${value}"] [data-appearance-sample]`);
        await expect(swatch).toHaveCSS("background-color", pair.color);
      }
      return pair;
    };
    const shadowValues = () =>
      page
        .locator("[data-appearance-shadow] [data-appearance-sample]")
        .evaluateAll((elements) => elements.map((element) => getComputedStyle(element).boxShadow));
    const lightShadows = await shadowValues();
    expect(new Set(lightShadows).size).toBe(4);
    expect(lightShadows[0]).toBe("none");
    const light = await checkPair();
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    // Wait for the docs theme background fade to finish before checking contrast.
    await page.waitForTimeout(200);
    const darkShadows = await shadowValues();
    expect(new Set(darkShadows).size).toBe(4);
    expect(darkShadows[0]).toBe("none");
    for (let i = 1; i < darkShadows.length; i++) expect(darkShadows[i]).not.toBe(lightShadows[i]);
    const dark = await checkPair();
    expect(dark.color).not.toBe(light.color);
    expect(dark.background).not.toBe(light.background);
    const darkViolations = await runAxe(page, "[data-kx-box-surfaces]", { contrastOnly: true });
    expect(
      darkViolations.filter((item) => !(item.id === "color-contrast" && item.rawSwatchesOnly)),
    ).toEqual([]);
  });

  test("documents every appearance token and renders the actual styles", async ({ page }) => {
    await openBoxPage(page);
    for (const [attribute, count] of [
      ["bg", 14],
      ["color", 13],
      ["radius", 9],
      ["shadow", 4],
    ] as const) {
      await expect(page.locator(`[data-appearance-${attribute}]`)).toHaveCount(count);
    }
    const sample = (prop: string, value: string) =>
      page.locator(`[data-appearance-${prop}="${value}"] [data-appearance-sample]`);
    for (const value of ["primary", "success", "warning", "danger", "info", "muted"]) {
      const expected = await sample("color", value).evaluate((element, token) => {
        const probe = document.createElement("span");
        probe.style.color = `var(--kx-${token === "muted" ? "text-muted" : token})`;
        element.appendChild(probe);
        const color = getComputedStyle(probe).color;
        probe.remove();
        return color;
      }, value);
      await expect(sample("color", value)).toHaveCSS("color", expected);
    }
    await expect(sample("bg", "transparent")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(sample("radius", "none")).toHaveCSS("border-radius", "0px");
    await expect(sample("radius", "xs")).toHaveCSS("border-radius", "4px");
    await expect(sample("radius", "2xl")).toHaveCSS("border-radius", "24px");
    await expect(sample("radius", "3xl")).toHaveCSS("border-radius", "32px");
    await expect(sample("radius", "full")).toHaveCSS("border-radius", "9999px");
    for (const value of ["2xl", "3xl", "full"]) {
      await expect(sample("radius", value)).toHaveCSS("height", "100px");
    }
    await expect(sample("shadow", "none")).toHaveCSS("box-shadow", "none");
    await expect(sample("shadow", "lg")).not.toHaveCSS("box-shadow", "none");
    const defaults = page.getByTestId("box-default-appearance");
    await expect(defaults).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(defaults).toHaveCSS("border-radius", "0px");
    await expect(defaults).toHaveCSS("box-shadow", "none");
    expect(
      await defaults.evaluate(
        (element) =>
          getComputedStyle(element).color === getComputedStyle(element.parentElement!).color,
      ),
    ).toBe(true);
  });

  test("spacing tokens set padding and margin, including responsive values", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openBoxPage(page);
    const p4 = page.getByTestId("box-base-padding");
    await expect(p4).toHaveCSS("padding-top", "16px");
    await expect(p4).toHaveCSS("padding-left", "16px");
    const combined = page.getByTestId("box-combined-static");
    await expect(combined).toHaveCSS("padding-left", "24px");
    await expect(combined).toHaveCSS("padding-top", "4px");
    await expect(combined).toHaveCSS("padding-bottom", "16px");

    const responsive = page.getByTestId("box-responsive-padding");
    await expect(responsive).toHaveCSS("padding-left", "40px");
    await expect(responsive).toHaveCSS("padding-top", "40px");
  });

  test("border sides, colors, styles, widths and logical directions apply", async ({ page }) => {
    await openBoxPage(page);
    const sample = (group: string, value: string) =>
      page.locator(`[data-border-${group}="${value}"] [data-border-sample]`);
    for (const [group, count] of [
      ["side", 7],
      ["color", 8],
      ["style", 4],
      ["width", 3],
    ] as const) {
      await expect(page.locator(`[data-border-${group}]`)).toHaveCount(count);
    }
    const sides = ["top", "right", "bottom", "left"] as const;
    for (const [prop, active] of [
      ["border", sides],
      ["borderTop", ["top"]],
      ["borderRight", ["right"]],
      ["borderBottom", ["bottom"]],
      ["borderLeft", ["left"]],
      ["borderStart", ["left"]],
      ["borderEnd", ["right"]],
    ] as const) {
      for (const side of sides) {
        await expect(sample("side", prop)).toHaveCSS(
          `border-${side}-width`,
          (active as readonly string[]).includes(side) ? "2px" : "0px",
        );
      }
    }
    for (const color of [
      "primary",
      "success",
      "warning",
      "danger",
      "info",
      "neutral",
      "default",
      "transparent",
    ]) {
      const el = sample("color", color);
      const expected = await el.evaluate((element, value) => {
        const probe = document.createElement("span");
        probe.style.color =
          value === "transparent"
            ? "transparent"
            : `var(--kx-${value === "default" ? "border" : value})`;
        element.appendChild(probe);
        const color = getComputedStyle(probe).color;
        probe.remove();
        return color;
      }, color);
      await expect(el).toHaveCSS("border-top-color", expected);
      await expect(el).toHaveCSS("border-top-width", "2px");
    }
    for (const style of ["solid", "dashed", "dotted", "none"]) {
      await expect(sample("style", style)).toHaveCSS("border-top-style", style);
      await expect(sample("style", style)).toHaveCSS(
        "border-top-width",
        style === "none" ? "0px" : "2px",
      );
    }
    for (const [value, width] of [
      ["thin", "1px"],
      ["medium", "2px"],
      ["thick", "4px"],
    ]) {
      await expect(sample("width", value)).toHaveCSS("border-top-width", width);
    }
    for (const [direction, prop, side, opposite] of [
      ["ltr", "borderStart", "left", "right"],
      ["ltr", "borderEnd", "right", "left"],
      ["rtl", "borderStart", "right", "left"],
      ["rtl", "borderEnd", "left", "right"],
    ]) {
      const element = page.locator(
        `[data-logical-border="${direction}-${prop}"] [data-border-sample]`,
      );
      await expect(element).toHaveCSS(`border-${side}-width`, "2px");
      await expect(element).toHaveCSS(`border-${opposite}-width`, "0px");
    }
    await expect(page.getByTestId("box-nested-border")).toHaveCSS("border-top-width", "1px");
    await expect(page.getByTestId("box-nested-border")).toHaveCSS("border-top-style", "solid");
    await expect(page.getByTestId("box-border-off")).toHaveCSS("border-top-width", "0px");
    await expect(page.getByTestId("box-border-modifiers")).toHaveCSS("border-top-width", "0px");
    await expect(page.getByTestId("box-border-default")).toHaveCSS("border-top-width", "1px");
  });

  test("sizes, overflow, and display apply the matching CSS", async ({ page }) => {
    await openBoxPage(page);
    const sizes = page.locator("[data-kx-box-sizes]");
    const fixed = sizes.locator('[data-size-prop="w"] [data-size-sample]');
    await expect(fixed).toHaveCSS("width", "100px");
    await expect(fixed).toHaveCSS("height", "48px");
    for (const [key, property, value] of [
      ["h", "height", "64px"],
      ["minW", "width", "100px"],
      ["maxW", "width", "200px"],
      ["minH", "height", "64px"],
      ["maxH", "height", "64px"],
    ]) {
      await expect(sizes.locator(`[data-size-prop="${key}"] [data-size-sample]`)).toHaveCSS(
        property,
        value,
      );
    }
    await expect(sizes.locator("[data-size-prop]")).toHaveCount(6);
    const namedStatic = page.getByTestId("box-named-static");
    const namedResponsive = page.getByTestId("box-named-responsive");
    await expect(namedStatic).toHaveCSS("width", "480px");
    await expect(namedResponsive).toHaveCSS("width", "480px");
    const namedScope = page.getByTestId("box-named-token-scope");
    await namedScope.evaluate((element) =>
      element.style.setProperty("--kx-breakpoint-xs", "160px"),
    );
    await expect(namedStatic).toHaveCSS("width", "160px");
    await expect(namedResponsive).toHaveCSS("width", "160px");
    await namedScope.evaluate((element) => element.style.removeProperty("--kx-breakpoint-xs"));
    for (const unit of [4, 6, 8]) {
      const custom = sizes.locator(`[data-size-unit="${unit}"]`);
      await expect(custom.locator("[data-custom-step]")).toHaveCSS("width", `${10 * unit}px`);
      await expect(custom.locator("[data-custom-fixed]")).toHaveCSS("width", "100px");
    }
    await expect(sizes.locator("[data-overflow-prop]")).toHaveCount(12);
    for (const prop of ["overflow", "overflowX", "overflowY"]) {
      for (const value of ["auto", "hidden", "scroll", "visible"]) {
        const sample = sizes.locator(
          `[data-overflow-prop="${prop}"][data-overflow-value="${value}"] [data-overflow-sample]`,
        );
        const cssProp =
          prop === "overflowX" ? "overflow-x" : prop === "overflowY" ? "overflow-y" : "overflow";
        await expect(sample).toHaveCSS(cssProp, value);
        if (value === "auto" || value === "scroll") {
          await expect(sample).toHaveAttribute("tabindex", "0");
          expect(
            await sample.evaluate(
              (el, axis) =>
                axis === "overflowY"
                  ? el.scrollHeight > el.clientHeight
                  : el.scrollWidth > el.clientWidth,
              prop,
            ),
          ).toBe(true);
        }
      }
    }
    await page.setViewportSize({ width: 550, height: 900 });
    await expect(page.getByTestId("box-size-max-none")).toHaveCSS("max-width", "100px");
    await page.setViewportSize({ width: 1100, height: 900 });
    await expect(page.getByTestId("box-size-max-none")).toHaveCSS("max-width", "none");
    await expect(page.getByTestId("box-size-default")).toHaveCSS("overflow", "visible");

    const display = page.locator("[data-kx-box-display]");
    await expect(display.locator("[data-display-value]")).toHaveCount(8);
    for (const value of [
      "block",
      "inline",
      "inline-block",
      "flex",
      "inline-flex",
      "grid",
      "inline-grid",
      "none",
    ]) {
      const sample = display.locator(`[data-display-value="${value}"] [data-display-sample]`);
      await expect(sample).toHaveCSS("display", value);
      if (value === "none") await expect(sample).toBeHidden();
    }
    await expect(display.locator("[data-text-align]")).toHaveCount(4);
    for (const value of ["start", "center", "end", "justify"]) {
      await expect(display.locator(`[data-text-align="${value}"] [data-align-sample]`)).toHaveCSS(
        "text-align",
        value,
      );
    }
    for (const dir of ["ltr", "rtl"]) {
      for (const align of ["start", "end"]) {
        const sample = display.locator(`[data-align-direction="${dir}-${align}"]`);
        await expect(sample).toHaveCSS("direction", dir);
        await expect(sample).toHaveCSS("text-align", align);
      }
    }
    await expect(display.locator("[data-cursor-value]")).toHaveCount(7);
    for (const value of ["default", "pointer", "text", "move", "grab", "not-allowed", "wait"]) {
      await expect(
        display.locator(`[data-cursor-value="${value}"] [data-cursor-sample]`),
      ).toHaveCSS("cursor", value);
    }
    await page.setViewportSize({ width: 550, height: 900 });
    await expect(page.getByTestId("box-responsive-display")).toHaveCSS("display", "block");
    await expect(page.getByTestId("box-responsive-visible")).toBeHidden();
    await page.setViewportSize({ width: 1100, height: 900 });
    await expect(page.getByTestId("box-responsive-display")).toHaveCSS("display", "flex");
    await expect(page.getByTestId("box-responsive-visible")).toBeVisible();
    await expect(page.getByTestId("box-display-default")).toHaveCSS("display", "block");
  });

  test("position, inset, and z-index place boxes", async ({ page }) => {
    await openBoxPage(page);
    const position = page.locator("[data-kx-box-position]");
    await expect(position.locator("[data-position-value]")).toHaveCount(5);
    for (const value of ["static", "relative", "absolute", "fixed", "sticky"]) {
      await expect(
        position.locator(`[data-position-value="${value}"] [data-position-sample]`),
      ).toHaveCSS("position", value);
    }
    const stickyFrame = position.locator('[data-position-value="sticky"] [data-position-frame]');
    const sticky = stickyFrame.locator("[data-position-sample]");
    await stickyFrame.evaluate((element) => {
      element.scrollTop = 100;
    });
    const stickyBounds = await sticky.boundingBox();
    const frameBounds = await stickyFrame.boundingBox();
    const stickyInset = await stickyFrame.evaluate(
      (element) => element.clientTop + Number.parseFloat(getComputedStyle(element).paddingTop),
    );
    expect(Math.abs((stickyBounds?.y ?? 0) - (frameBounds?.y ?? 0) - stickyInset)).toBeLessThan(2);
    for (const side of ["top", "right", "bottom", "left"]) {
      await expect(position.locator(`[data-inset-side="${side}"] [data-offset-sample]`)).toHaveCSS(
        side,
        "0px",
      );
    }
    const frame = page.getByTestId("box-inset-frame");
    const inner = await frame.evaluate((el) => ({
      width: el.clientWidth,
      height: el.clientHeight,
    }));
    const fill = await page.getByTestId("box-inset-fill").boundingBox();
    expect(Math.abs((fill?.width ?? 0) - inner.width)).toBeLessThan(1);
    expect(Math.abs((fill?.height ?? 0) - inner.height)).toBeLessThan(1);
    const auto = page.getByTestId("box-inset-auto");
    const autoFrame = await auto.evaluate((el) => el.parentElement!.clientHeight);
    expect((await auto.boundingBox())!.height).toBeLessThan(autoFrame);
    const override = await page.getByTestId("box-inset-override").boundingBox();
    const overrideFrame = await page.getByTestId("box-inset-override-frame").boundingBox();
    expect(
      Math.abs(override!.y + override!.height - (overrideFrame!.y + overrideFrame!.height - 1)),
    ).toBeLessThan(2);
    await expect(position.locator("[data-z-value]")).toHaveCount(10);
    for (const [value, computed] of [
      ["auto", "auto"],
      ["0", "0"],
      ["10", "10"],
      ["20", "20"],
      ["30", "30"],
      ["40", "40"],
      ["50", "50"],
      ["dropdown", "50"],
      ["modal", "100"],
      ["toast", "150"],
    ]) {
      await expect(position.locator(`[data-z-value="${value}"] [data-z-sample]`)).toHaveCSS(
        "z-index",
        computed,
      );
    }
  });

  test("polymorphic as and asChild render the right element and compose events", async ({
    page,
  }) => {
    await openBoxPage(page);
    const section = page.locator("[data-kx-box-as]");
    for (const tag of ["div", "section", "article", "aside", "span", "a", "button"]) {
      expect(
        await section
          .locator(`[data-box-element="${tag}"]`)
          .evaluate((el) => el.tagName.toLowerCase()),
      ).toBe(tag);
    }
    await expect(section.locator('[data-box-element="custom"]')).toHaveAttribute("href", "#box");
    const link = page.getByTestId("box-slotted-link");
    await expect(link).toHaveAttribute("href", "#box");
    await expect(link).toHaveAttribute("data-kx-box");
    await expect(link).toHaveText("asChild link");
    expect(await link.getAttribute("class")).toContain("bg-primary-subtle");
    expect(await page.getByTestId("box-slot-fallback").evaluate((el) => el.tagName)).toBe("DIV");
    const button = section.getByRole("button", { name: "Run handlers" });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("box-event-order")).toHaveText("Child → Box");
    await section.getByRole("checkbox", { name: "Prevent default in child" }).check();
    await button.click();
    await expect(page.getByTestId("box-event-order")).toHaveText("Child");
  });

  test("visuallyHidden preserves accessible text and differs from display none", async ({
    page,
  }) => {
    await openBoxPage(page);
    const section = page.locator("[data-kx-box-a11y]");
    const hidden = page.getByTestId("box-hidden-text");
    const box = await hidden.boundingBox();
    expect(box?.width).toBeLessThanOrEqual(1);
    expect(box?.height).toBeLessThanOrEqual(1);
    await expect(hidden).toHaveCSS("overflow", "hidden");
    await expect(section.getByRole("button", { name: "Add item" })).toHaveCount(1);
    await expect(section.getByRole("region", { name: "Account information" })).toHaveCount(1);
    const snapshot = await section.ariaSnapshot();
    expect(snapshot).toContain("Extra text for screen readers");
    expect(snapshot).not.toContain("Hidden from everyone");
    await expect(page.getByTestId("box-display-none")).toBeHidden();
  });

  test("mixed responsive spacing preserves shorthand below a supplied breakpoint", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 550, height: 900 });
    await openBoxPage(page);
    const mixed = page.getByTestId("box-mixed-padding");
    const side = page.getByTestId("box-mixed-side");
    await expect(mixed).toHaveCSS("padding-left", "16px");
    await expect(side).toHaveCSS("padding-top", "16px");
    await page.setViewportSize({ width: 1000, height: 900 });
    await expect(mixed).toHaveCSS("padding-left", "8px");
    await expect(mixed).toHaveCSS("padding-top", "16px");
    await expect(side).toHaveCSS("padding-top", "4px");
    await expect(side).toHaveCSS("padding-left", "16px");
  });

  test("logical spacing, responsive sizing, named z-index and border widths apply", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 550, height: 900 });
    await openBoxPage(page);
    const logical = page.getByTestId("box-logical-spacing");
    await expect(logical).toHaveCSS("padding-right", "16px");
    await expect(logical).toHaveCSS("padding-left", "8px");
    await expect(logical).toHaveCSS("margin-right", "12px");
    await expect(logical).toHaveCSS("margin-left", "4px");
    await expect(logical).toHaveCSS("border-radius", "4px");
    const layout = page.getByTestId("box-responsive-layout");
    await expect(layout).toHaveCSS("display", "block");
    await expect(layout).toHaveCSS("width", "100px");
    await expect(layout).toHaveCSS("height", "48px");
    await page.setViewportSize({ width: 1100, height: 900 });
    await expect(layout).toHaveCSS("display", "inline-grid");
    await expect(layout).toHaveCSS("width", "200px");
    await expect(layout).toHaveCSS("height", "64px");
    await expect(page.getByTestId("box-named-z")).toHaveCSS("z-index", "100");
    await expect(page.getByTestId("box-medium-border")).toHaveCSS("border-top-width", "2px");
    await expect(page.getByTestId("box-thick-border")).toHaveCSS("border-top-width", "4px");
    await expect(page.getByTestId("box-thick-border")).toHaveCSS("border-bottom-width", "0px");
  });

  test("documents all 18 spacing props and demonstrates auto margin", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openBoxPage(page);
    await expect(page.locator("[data-spacing-prop]")).toHaveCount(18);
    for (const prop of [
      "p",
      "px",
      "py",
      "pt",
      "pr",
      "pb",
      "pl",
      "ps",
      "pe",
      "m",
      "mx",
      "my",
      "mt",
      "mr",
      "mb",
      "ml",
      "ms",
      "me",
    ]) {
      await expect(page.locator(`[data-spacing-prop="${prop}"]`)).toHaveCount(1);
    }
    const centered = page.getByTestId("box-auto-margin");
    const margins = await centered.evaluate((element) => {
      const css = getComputedStyle(element);
      return [parseFloat(css.marginLeft), parseFloat(css.marginRight)];
    });
    expect(margins[0]).toBeGreaterThan(0);
    expect(margins[0]).toBe(margins[1]);
  });
});

test("Box props reference documents every prop with a description", async ({ page }) => {
  await openBoxPage(page);
  const table = page.getByRole("table", { name: "Box Props", exact: true });
  await expect(table).toBeVisible();
  await expect(table.getByRole("columnheader")).toHaveCount(4);
  await expect(table.getByRole("columnheader", { name: "Description", exact: true })).toBeVisible();
  const rows = table.locator("tbody tr");
  await expect(rows).toHaveCount(55);
  const descriptions = await rows.locator("td:last-child").allTextContents();
  expect(descriptions.every((description) => description.trim().length > 0)).toBe(true);
  await loadAxe(page);
  expect(await runAxe(page, 'table[aria-label="Box Props"]')).toEqual([]);
  await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
  await page.waitForTimeout(200);
  expect(await runAxe(page, 'table[aria-label="Box Props"]')).toEqual([]);
});
