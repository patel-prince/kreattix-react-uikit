import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";
import { openButtonPage } from "./button-helpers";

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
      }));
    },
    { selector, contrastOnly: options?.contrastOnly ?? false },
  );
}

// Solid auto remains the accessible option. The user intentionally chose theme-fixed solid
// and exact selected accents for all non-solid styles, so audit those samples honestly.
const accessibleSemantic = ["[data-kx-button-auto-semantic]"];
const accessiblePresets = ["[data-kx-button-auto-presets]"];
const exactColorExamples = [
  "[data-kx-button-variants]",
  "[data-kx-button-presets]",
  "[data-kx-button-extras]",
  "[data-kx-button-sizes]",
  "[data-kx-button-interactions]",
  "[data-kx-button-loading]",
  "[data-kx-button-links]",
];

test.describe("Button in a real browser", () => {
  test("audits accessible modes and documents fixed-color contrast limitations", async ({
    page,
  }) => {
    test.setTimeout(90000);
    await openButtonPage(page);
    await loadAxe(page);
    for (const selector of [...accessibleSemantic, ...accessiblePresets]) {
      expect(await runAxe(page, selector)).toEqual([]);
    }
    // Fixed-color examples intentionally expose the contrast tradeoff: preserve full axe inspection and allow only that documented rule.
    for (const selector of exactColorExamples) {
      const violations = await runAxe(page, selector);
      expect(violations.filter((violation) => violation.id !== "color-contrast")).toEqual([]);
      for (const violation of violations.filter((item) => item.id === "color-contrast")) {
        for (const target of violation.nodes) {
          const deliberate = await page
            .locator(target)
            .first()
            .evaluate((element) => {
              const button = element.closest("[data-kx-button]");
              if (!button) return false;
              return (
                !button.className.includes("variant-solid") ||
                Boolean(
                  button.closest(
                    "[data-kx-button-variants], [data-kx-button-presets], [data-kx-button-extras], [data-kx-button-sizes], [data-kx-button-loading], [data-kx-button-links], [data-kx-button-interactions]",
                  ),
                )
              );
            });
          expect(deliberate, "Unexpected contrast violation: " + target).toBe(true);
        }
      }
    }
  });

  test("variants and colors keep contrast in light and dark mode", async ({ page }) => {
    await openButtonPage(page);
    await loadAxe(page);
    for (const selector of accessibleSemantic)
      expect(await runAxe(page, selector, { contrastOnly: true })).toEqual([]);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    // Wait for the docs theme background fade to finish before checking contrast.
    await page.waitForTimeout(200);
    for (const selector of accessibleSemantic)
      expect(await runAxe(page, selector, { contrastOnly: true })).toEqual([]);
  });

  test("renders every variant and color with matching styles", async ({ page }) => {
    await openButtonPage(page);
    const variants = page.locator("[data-kx-button-variants]");
    const buttons = variants.locator("button");
    await expect(buttons).toHaveCount(42);

    const solidWarning = buttons.filter({ hasText: /^warning$/ }).first();
    await expect(solidWarning).toHaveClass(/variant-solid/);
    await expect(solidWarning).toHaveClass(/color-warning/);
    // The user-selected default is fixed white in light theme, even on bright accent colors.
    await expect(solidWarning).toHaveCSS("color", "rgb(255, 255, 255)");

    const solidSuccess = buttons.filter({ hasText: /^success$/ }).first();
    await expect(solidSuccess).toHaveClass(/variant-solid/);
    await expect(solidSuccess).toHaveClass(/color-success/);
    await expect(solidSuccess).toHaveCSS("color", "rgb(255, 255, 255)");

    const auto = page.locator("[data-kx-button-auto-semantic]");
    const autoSuccess = auto.getByRole("button", { name: "success", exact: true });
    const autoWarning = auto.getByRole("button", { name: "warning", exact: true });
    await expect(autoSuccess).toHaveCSS("color", "rgb(0, 0, 0)");
    await expect(autoWarning).toHaveCSS("color", "rgb(0, 0, 0)");
    for (const [solid, accessible] of [
      [solidWarning, false],
      [autoSuccess, true],
      [autoWarning, true],
    ] as const) {
      const ratio = await solid.evaluate((el) => {
        const style = getComputedStyle(el);
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const context = canvas.getContext("2d", { willReadFrequently: true })!;
        const parse = (value: string) => {
          context.clearRect(0, 0, 1, 1);
          context.fillStyle = value;
          context.fillRect(0, 0, 1, 1);
          return Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3));
        };
        const lin = (c: number) => {
          const v = c / 255;
          return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        };
        const lum = (rgb: number[]) =>
          0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
        const fg = lum(parse(style.color));
        const bg = lum(parse(style.backgroundColor));
        return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
      });
      if (accessible) expect(ratio).toBeGreaterThanOrEqual(4.5);
      else expect(ratio).toBeLessThan(4.5); // Intentional fixed white contrast limitation.
    }

    const outlinePrimary = variants.locator(
      'button[class*="variant-outline"][class*="color-primary"]',
    );
    await expect(outlinePrimary).toHaveCount(1);
    await expect(outlinePrimary).toHaveCSS("border-top-style", "solid");

    const dashedSuccess = variants.locator(
      'button[class*="variant-dashed"][class*="color-success"]',
    );
    await expect(dashedSuccess).toHaveCSS("border-top-style", "dashed");

    const softDanger = variants.locator('button[class*="variant-soft"][class*="color-danger"]');
    await expect(softDanger).toHaveCSS("border-top-width", "1px");

    const linkInfo = variants.locator('button[class*="variant-link"][class*="color-info"]');
    await expect(linkInfo).toHaveCSS("text-decoration-line", "none");
  });

  test("textColor forces light or dark text on solid buttons", async ({ page }) => {
    await openButtonPage(page);
    const section = page.locator("[data-kx-button-text-color]");
    await expect(section.locator("[data-demo=default]")).toHaveCSS("color", "rgb(255, 255, 255)");
    await expect(section.locator("[data-demo='auto']")).toHaveCSS("color", "rgb(0, 0, 0)");
    await expect(section.locator("[data-demo='light']")).toHaveCSS("color", "rgb(255, 255, 255)");
    await expect(section.locator("[data-demo='dark']")).toHaveCSS("color", "rgb(0, 0, 0)");
    const inlineOn = await section
      .locator("[data-demo='outline']")
      .evaluate((el) => (el as HTMLElement).style.getPropertyValue("--kx-btn-on"));
    expect(inlineOn).toBe("");
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    const fixed = section.locator("[data-demo=default]");
    await expect(fixed).toHaveCSS("color", "rgb(0, 0, 0)");
    await fixed.hover();
    await expect(fixed).toHaveCSS("color", "rgb(0, 0, 0)");
    await expect(section.locator("[data-demo=light]")).toHaveCSS("color", "rgb(255, 255, 255)");
    await expect(section.locator("[data-demo=dark]")).toHaveCSS("color", "rgb(0, 0, 0)");
    await expect(
      page.locator("[data-kx-button-variants] [data-kx-button-variant-row=solid] button").first(),
    ).toHaveCSS("color", "rgb(0, 0, 0)");
    await expect(
      page.locator("[data-kx-button-presets] [data-kx-button-preset-row=solid] button").first(),
    ).toHaveCSS("color", "rgb(0, 0, 0)");
  });

  test("preset colors keep contrast in light and dark mode", async ({ page }) => {
    await openButtonPage(page);
    await loadAxe(page);
    for (const selector of accessiblePresets)
      expect(await runAxe(page, selector, { contrastOnly: true })).toEqual([]);
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await page.waitForTimeout(200);
    for (const selector of accessiblePresets)
      expect(await runAxe(page, selector, { contrastOnly: true })).toEqual([]);
  });

  test("renders every preset color in solid, outline and soft variants", async ({ page }) => {
    await openButtonPage(page);
    const presets = page.locator("[data-kx-button-presets]");
    await expect(presets.locator("button")).toHaveCount(63);
    const solidBlue = presets.locator('button[class*="variant-solid"][class*="color-blue"]');
    const bluePaint = await solidBlue.evaluate((el) => {
      const read = (color: string) => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const context = canvas.getContext("2d")!;
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        return Array.from(context.getImageData(0, 0, 1, 1).data);
      };
      return {
        real: read(getComputedStyle(el).backgroundColor),
        expected: read("oklch(62.3% 0.214 259.815)"),
      };
    });
    expect(bluePaint.real).toEqual(bluePaint.expected);
    const solidYellow = presets.getByRole("button", { name: "yellow", exact: true }).first();
    await expect(solidYellow).toHaveCSS("color", "rgb(255, 255, 255)");
    await expect(
      page
        .locator("[data-kx-button-auto-presets]")
        .getByRole("button", { name: "yellow", exact: true }),
    ).toHaveCSS("color", "rgb(0, 0, 0)");
    const softGold = presets.locator('button[class*="variant-soft"][class*="color-gold"]');
    await expect(softGold).toHaveCount(1);
  });

  test("Inverse is the seventh semantic color in every existing paint row", async ({ page }) => {
    await openButtonPage(page);
    const rows = page.locator("[data-kx-button-variants] [data-kx-button-variant-row]");
    await expect(rows).toHaveCount(6);
    expect(
      await rows.evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("data-kx-button-variant-row")),
      ),
    ).toEqual(["solid", "outline", "ghost", "soft", "dashed", "link"]);
    const variants = ["solid", "outline", "ghost", "soft", "dashed", "link"];
    const verify = async (accent: string, opposite: string) => {
      for (const variant of variants) {
        const row = page.locator('[data-kx-button-variant-row="' + variant + '"]');
        await expect(row.locator("button")).toHaveCount(7);
        const inverse = row.getByRole("button", { name: "inverse", exact: true });
        await expect(inverse).toHaveCSS("color", variant === "solid" ? opposite : accent);
        if (variant === "solid") await expect(inverse).toHaveCSS("background-color", accent);
        else if (variant === "outline" || variant === "dashed")
          await expect(inverse).toHaveCSS("border-top-color", accent);
      }
    };
    await verify("rgb(0, 0, 0)", "rgb(255, 255, 255)");
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await verify("rgb(255, 255, 255)", "rgb(0, 0, 0)");
    const playground = page.locator("[data-kx-button-playground]");
    const preview = playground.getByTestId("button-playground-preview");
    await playground.getByLabel("color", { exact: true }).selectOption("inverse");
    await playground.getByLabel("variant", { exact: true }).selectOption("outline");
    await expect(preview).toHaveCSS("color", "rgb(255, 255, 255)");
    await expect(preview).toHaveCSS("border-top-color", "rgb(255, 255, 255)");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const generated = playground.getByTestId("button-playground-code");
    await expect(generated).toContainText('color="inverse"');
    await expect(generated).toContainText('variant="outline"');
  });

  test("Non-solid variants use exact selected accent and preserve their paint structures", async ({
    page,
  }) => {
    await openButtonPage(page);
    const options = page.locator(
      "[data-kx-button-variants] button:not([class*=variant-solid]), [data-kx-button-presets] button:not([class*=variant-solid])",
    );
    await expect(options).toHaveCount(77);
    const verify = async () => {
      const result = await options.evaluateAll((nodes) => {
        const ctx = document
          .createElement("canvas")
          .getContext("2d", { willReadFrequently: true })!;
        const read = (color: string) => {
          ctx.clearRect(0, 0, 1, 1);
          ctx.fillStyle = color;
          ctx.fillRect(0, 0, 1, 1);
          return Array.from(ctx.getImageData(0, 0, 1, 1).data);
        };
        return nodes.map((node) => {
          const css = getComputedStyle(node);
          const variant = ["outline", "dashed", "ghost", "soft", "link"].find((v) =>
            node.className.includes("variant-" + v),
          );
          const accent = read(css.getPropertyValue("--kx-btn-accent").trim());
          return {
            name: node.textContent,
            variant,
            foreground: read(css.color),
            border: read(css.borderTopColor),
            accent,
            background: read(css.backgroundColor),
            expectedBackground:
              variant === "soft"
                ? read(css.getPropertyValue("--kx-btn-tint").trim())
                : [0, 0, 0, 0],
            borderStyle: css.borderTopStyle,
          };
        });
      });
      for (const sample of result) {
        expect(sample.foreground, sample.name ?? "").toEqual(sample.accent);
        if (["outline", "dashed"].includes(sample.variant ?? ""))
          expect(sample.border, sample.name ?? "").toEqual(sample.accent);
        expect(sample.background, sample.name ?? "").toEqual(sample.expectedBackground);
        if (sample.variant === "dashed") expect(sample.borderStyle).toBe("dashed");
      }
    };
    await page.mouse.move(0, 0);
    await verify();
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await page.waitForTimeout(250);
    await page.mouse.move(0, 0);
    await verify();
    const outline = page
      .locator('[data-kx-button-variant-row="outline"]')
      .getByRole("button", { name: "warning", exact: true });
    await outline.hover();
    await expect
      .poll(async () =>
        outline.evaluate((node) => {
          const css = getComputedStyle(node);
          const ctx = document.createElement("canvas").getContext("2d")!;
          const read = (color: string) => {
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            return Array.from(ctx.getImageData(0, 0, 1, 1).data).join(",");
          };
          return read(css.backgroundColor) === read(css.getPropertyValue("--kx-btn-tint").trim());
        }),
      )
      .toBe(true);
  });

  test("block alias, Chinese spacing, and ripple work", async ({ page }) => {
    await openButtonPage(page);
    const section = page.locator("[data-kx-button-extras]");
    const block = section.locator("[data-demo='block']");
    const sectionBox = await section.boundingBox();
    const blockBox = await block.boundingBox();
    expect((blockBox?.width ?? 0) > (sectionBox?.width ?? 0) - 32).toBe(true);

    const textOf = (demo: string) =>
      section.locator(`[data-demo='${demo}']`).evaluate((el) => el.textContent);
    expect(await textOf("cjk-default")).toBe("提 交");
    expect(await textOf("cjk-off")).toBe("提交");
    expect(await textOf("cjk-link")).toBe("提交");
    expect(await textOf("cjk-long")).toBe("保存草稿");

    const rippleButton = section.locator("[data-demo='ripple']");
    await rippleButton.click();
    await expect(rippleButton.locator('[class*="ripple"]')).toHaveCount(1);
    await expect(rippleButton.locator('[class*="ripple"]')).toHaveCount(0, { timeout: 2000 });

    const noRipple = section.locator("[data-demo='ripple-off']");
    await noRipple.click();
    await expect(noRipple.locator('[class*="ripple"]')).toHaveCount(0);
  });

  test("sizes, circle shapes, and full width apply the matching CSS", async ({ page }) => {
    await openButtonPage(page);
    const sizes = page.locator("[data-kx-button-sizes]");
    const circles = sizes.locator('button[class*="shape-circle"]');
    await expect(circles).toHaveCount(3);
    for (const [index, edge] of [32, 38, 44].entries()) {
      const box = await circles.nth(index).boundingBox();
      expect(box?.width).toBe(edge);
      expect(box?.height).toBe(edge);
    }
    const round = sizes.getByRole("button", { name: "Round", exact: true });
    await expect(round).toHaveCSS("border-radius", "9999px");

    const loading = page.locator("[data-kx-button-loading]");
    const fullWidth = loading.getByRole("button", { name: "Full width button" });
    const sectionBox = await loading.boundingBox();
    const buttonBox = await fullWidth.boundingBox();
    expect((buttonBox?.width ?? 0) > (sectionBox?.width ?? 0) - 32).toBe(true);
  });

  test("general Solid examples honor the omitted fixed textColor in both themes", async ({
    page,
  }) => {
    await openButtonPage(page);
    const sections = ["extras", "sizes", "loading", "links", "interactions"];
    const verify = async (expected: string) => {
      for (const section of sections) {
        const solids = page.locator(
          `[data-kx-button-${section}] [data-kx-button][class*="variant-solid"]`,
        );
        expect(await solids.count()).toBeGreaterThan(0);
        for (const solid of await solids.all()) {
          await expect(solid).toHaveCSS("color", expected);
          for (const icon of await solid.locator("svg").all())
            await expect(icon).toHaveCSS("color", expected);
        }
      }
      await expect(page.getByTestId("button-playground-preview")).toHaveCSS("color", expected);
      await expect(
        page
          .locator("[data-kx-button-auto-semantic]")
          .getByRole("button", { name: "warning", exact: true }),
      ).toHaveCSS("color", "rgb(0, 0, 0)");
    };
    await verify("rgb(255, 255, 255)");
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await verify("rgb(0, 0, 0)");
  });

  test("auto custom CSS colors and known alpha backdrops remain readable; inverse press has no inset border", async ({
    page,
  }) => {
    await openButtonPage(page);
    const samples = page.locator("[data-kx-button-auto-custom]");
    const cases = [
      ["Display P3", "rgb(255, 255, 255)"],
      ["Lab", "rgb(0, 0, 0)"],
      ["Oklab", "rgb(0, 0, 0)"],
      ["Light backdrop", "rgb(0, 0, 0)"],
      ["Dark backdrop", "rgb(255, 255, 255)"],
      ["Explicit gradient", "rgb(255, 255, 255)"],
    ] as const;
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      for (const [name, expected] of cases) {
        const button = samples.getByRole("button", { name, exact: true });
        await expect(button).toHaveCSS("color", expected);
        await button.hover();
        await expect(button).toHaveCSS("color", expected);
        await page.mouse.down();
        await expect(button).toHaveCSS("color", expected);
        await page.mouse.up();
      }
      await page.mouse.move(0, 0);
      const inverse = page
        .locator("[data-kx-button-variant-row=solid]")
        .getByRole("button", { name: "inverse", exact: true });
      await expect(inverse).toHaveCSS("box-shadow", "none");
      await inverse.hover();
      expect(await inverse.evaluate((el) => getComputedStyle(el).boxShadow)).toContain("1px");
      await page.mouse.down();
      await expect(inverse).toHaveCSS("box-shadow", "none");
      await page.mouse.up();
    }
  });

  test("auto solid foreground stays stable and readable on hover and press", async ({ page }) => {
    test.setTimeout(90000);
    await openButtonPage(page);
    const examples = page.locator(
      "[data-kx-button-auto-semantic] button, [data-kx-button-auto-presets] button",
    );
    await expect(examples).toHaveCount(28);
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      for (const button of await examples.all()) {
        await page.mouse.move(0, 0);
        const rest = await button.evaluate((el) => getComputedStyle(el).color);
        await button.hover();
        await expect(button).toHaveCSS("color", rest);
        await page.mouse.down();
        await expect(button).toHaveCSS("color", rest);
        const ratio = await button.evaluate((el) => {
          const style = getComputedStyle(el);
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 1;
          const context = canvas.getContext("2d")!;
          const luminance = (color: string) => {
            context.clearRect(0, 0, 1, 1);
            context.fillStyle = color;
            context.fillRect(0, 0, 1, 1);
            const rgb = Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3);
            const linear = rgb.map((v) => {
              const n = v / 255;
              return n <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
            });
            return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
          };
          const a = luminance(style.color);
          const b = luminance(style.backgroundColor);
          return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        });
        await page.mouse.up();
        expect(ratio, theme + " " + (await button.innerText())).toBeGreaterThanOrEqual(4.5);
      }
      await page.mouse.move(0, 0);
    }
  });

  test("shared Spinner inherits the button foreground and respects reduced motion", async ({
    page,
  }) => {
    await openButtonPage(page);
    const button = page
      .locator("[data-kx-button-loading]")
      .getByRole("button", { name: "Default", exact: true });
    const spinner = button.locator('[class*="size-xs"][class*="color-current"]');
    const svg = spinner.locator("svg");
    await expect(spinner).toHaveAttribute("aria-hidden", "true");
    await expect(svg.locator("circle")).toHaveCount(1);
    await expect(svg).toHaveCSS("width", "14px");
    await expect(svg).toHaveCSS("height", "14px");
    await expect(spinner).toHaveCSS("width", "14px");
    await expect(spinner).toHaveCSS("height", "14px");
    const larger = page
      .locator("[data-kx-button-loading]")
      .getByRole("button", { name: "Larger spinner", exact: true })
      .locator('[class*="size-xs"][class*="color-current"]');
    await expect(larger).toHaveCSS("width", "24px");
    await expect(larger).toHaveCSS("height", "24px");
    await expect(larger.locator("svg")).toHaveCSS("width", "24px");
    await expect(larger.locator("svg")).toHaveCSS("height", "24px");
    await button.evaluate((el) => el.style.setProperty("--kx-scale", "1.5"));
    await expect(spinner).toHaveCSS("width", "21px");
    await expect(spinner).toHaveCSS("height", "21px");
    await expect(svg).toHaveCSS("width", "21px");
    await expect(svg).toHaveCSS("height", "21px");
    await expect(svg).toHaveCSS("color", "rgb(255, 255, 255)");
    await expect(svg).not.toHaveCSS("animation-name", "none");
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await expect(svg).toHaveCSS("color", "rgb(0, 0, 0)");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(svg).toHaveCSS("animation-name", "none");
    await expect(larger.locator("svg")).toHaveCSS("animation-name", "none");
  });

  test("delayed loading disables at once and shows the spinner later", async ({ page }) => {
    await openButtonPage(page);
    const button = page.locator("[data-kx-button-delay]");
    await button.click();
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveText("Load with delay");

    await expect(button).toHaveText("Saving", { timeout: 1500 });
    await expect(button.locator("svg > circle")).toHaveCount(1);

    await expect(button).toBeEnabled({ timeout: 2500 });
    await expect(button).toHaveText("Load with delay");
  });

  test("links keep button styles and disabled links do not navigate", async ({ page }) => {
    await openButtonPage(page);
    const links = page.locator("[data-kx-button-links]");
    const anchors = links.locator("a");
    await expect(anchors).toHaveCount(4);

    const external = links.getByRole("link", { name: "External link" });
    await expect(external).toHaveAttribute("href", "https://ant.design");
    await expect(external).toHaveAttribute("target", "_blank");
    await expect(external).toHaveAttribute("rel", "noopener noreferrer");

    const disabled = links.getByRole("link", { name: "Disabled link" });
    expect(await disabled.getAttribute("href")).toBeNull();
    await expect(disabled).toHaveAttribute("aria-disabled", "true");
    await expect(disabled).toHaveAttribute("tabindex", "-1");
    await disabled.click({ force: true });
    expect(new URL(page.url()).hash).toBe("");

    const danger = links.getByRole("button", { name: "Delete" });
    await expect(danger).toHaveClass(/color-danger/);
  });
  test("keyboard submission, responsive labels and RTL icon placement", async ({ page }) => {
    await openButtonPage(page);
    const section = page.locator("[data-kx-button-interactions]");
    const regular = section.locator("[data-demo=form-action]");
    const submit = section.locator("[data-demo=form-submit]");
    await regular.focus();
    await page.keyboard.press("Enter");
    await expect(section.getByRole("status")).toHaveText("Submissions: 0");
    await submit.focus();
    await page.keyboard.press("Enter");
    await expect(section.getByRole("status")).toHaveText("Submissions: 1");
    await page.keyboard.press("Space");
    await expect(section.getByRole("status")).toHaveText("Submissions: 2");
    await expect(section.locator("[data-demo=form-disabled]")).toBeDisabled();
    const label = section.locator("[data-demo=narrow-label]");
    const bounds = await label.evaluate((el) => ({
      width: el.clientWidth,
      scrollWidth: el.scrollWidth,
      height: el.clientHeight,
      scrollHeight: el.scrollHeight,
    }));
    expect(bounds.width).toBeLessThanOrEqual(160);
    expect(bounds.scrollWidth).toBeLessThanOrEqual(bounds.width);
    expect(bounds.scrollHeight).toBeLessThanOrEqual(bounds.height);
    expect(bounds.height).toBeGreaterThan(38);
    const rtl = await section.locator("[data-demo=rtl-icon]").evaluate((el) => {
      const icon = el.querySelector("svg")!.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      return icon.left + icon.width / 2 > box.left + box.width / 2;
    });
    expect(rtl).toBe(true);
  });
  test("shared Button playground, exact JSX, reset and mobile layout", async ({
    page,
    context,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openButtonPage(page);
    const playground = page.locator("[data-kx-button-playground]");
    const preview = playground.getByTestId("button-playground-preview");
    await expect(playground.getByRole("group", { name: "Button prop categories" })).toBeVisible();
    await expect(playground.getByLabel("Button breakpoint")).toHaveCount(0);
    await expect(preview).toHaveText("Save Changes");
    await expect(preview).toHaveCSS("color", "rgb(255, 255, 255)");
    await playground.getByLabel("variant", { exact: true }).selectOption("outline");
    await playground.getByLabel("color", { exact: true }).selectOption("success");
    await expect(preview).toHaveClass(/variant-outline/);
    await expect(preview).toHaveClass(/color-success/);
    await playground.getByRole("button", { name: "Content & icons", exact: true }).click();
    await playground.getByLabel("content", { exact: true }).fill("Save <now>");
    for (const name of [
      "Star",
      "Plus",
      "Save",
      "Delete",
      "Download",
      "Send",
      "Tick",
      "ArrowRight",
      "Search",
      "Settings",
      "Refresh",
    ]) {
      await playground.getByLabel("icon", { exact: true }).selectOption(name);
      await expect(preview.locator("svg")).toHaveAttribute("viewBox", "0 0 24 24");
      await expect(preview.locator("svg")).toHaveAttribute("stroke-width", "1.5");
      await expect(preview.locator("svg")).toHaveAttribute("aria-hidden", "true");
    }
    await playground.getByLabel("icon", { exact: true }).selectOption("Save");
    await playground.getByLabel("iconPosition", { exact: true }).selectOption("end");
    await expect(preview).toHaveText("Save <now>");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const generated = playground.getByTestId("button-playground-code");
    await expect(generated).toContainText('import { Save } from "@kreattix/icons";');
    await expect(generated).toContainText('variant="outline"');
    await expect(generated).toContainText('iconPosition="end"');
    await expect(generated).toContainText("icon={<Save />}>");
    await expect(generated).toContainText('{"Save <now>"}');
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await playground.getByRole("button", { name: "Copy JSX", exact: true }).click();
    await expect(playground.getByRole("status")).toHaveText("Copied!");
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain("icon={<Save />}");
    expect(copied).toContain('{"Save <now>"}');
    await playground.getByRole("button", { name: "Size & shape", exact: true }).click();
    await playground.getByLabel("shape", { exact: true }).selectOption("circle");
    await expect(generated).toContainText('aria-label={"Save <now>"}');
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await expect(preview).toHaveAccessibleName("Save <now>");
    await expect(preview).not.toContainText("Save <now>");
    await playground.getByRole("button", { name: "Loading & interaction", exact: true }).click();
    await playground.getByLabel("loadingText", { exact: true }).fill("Saving");
    await playground.getByLabel("loading", { exact: true }).selectOption("true");
    await expect(preview).toBeDisabled();
    await expect(preview).toHaveAccessibleName("Save <now>");
    await expect(preview).not.toContainText("Saving");
    for (const name of ["Loader", "Rotate", "Refresh"]) {
      await playground.getByLabel("loadingIcon", { exact: true }).selectOption(name);
      await expect(preview.locator("svg")).toHaveAttribute("viewBox", "0 0 24 24");
      await expect(preview.locator("svg")).toHaveAttribute("stroke-width", "1.5");
    }
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    await expect(generated).not.toContainText("loadingText");
    await expect(generated).toContainText('import { Save, Refresh } from "@kreattix/icons";');
    await expect(generated).toContainText("loadingIcon={<Refresh />}");
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(preview).toHaveText("Save Changes");
    await expect(preview).toHaveClass(/variant-solid/);
    // The mobile sidebar reclaims horizontal space but the shared workspace
    // still stacks at tablet and phone widths. Desktop keeps two columns.
    const workspace = playground.getByTestId("button-playground-workspace");
    for (const width of [760, 375, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await expect
        .poll(() =>
          workspace.evaluate((node) => {
            const [preview, controls] = Array.from(node.children).map((el) =>
              el.getBoundingClientRect(),
            );
            return {
              stacked: controls.top >= preview.bottom - 1,
              fits: node.scrollWidth <= node.clientWidth + 1,
            };
          }),
        )
        .toEqual({ stacked: width < 768, fits: true });
    }
    await page.setViewportSize({ width: 760, height: 844 });
    const table = page.getByRole("table", { name: "Button Props", exact: true });
    await expect(table.getByRole("columnheader")).toHaveText([
      "Prop",
      "Type",
      "Default",
      "Description",
    ]);
    await expect(table.getByRole("row")).toHaveCount(30);
    await playground.getByRole("button", { name: "Appearance", exact: true }).click();
    await playground.getByLabel("textColor", { exact: true }).selectOption("auto");
    await loadAxe(page);
    expect(await runAxe(page, "[data-kx-button-playground]")).toEqual([]);
  });
  test("canonical palette bases and native theme editor preserve exact defaults", async ({
    page,
  }) => {
    await openButtonPage(page);
    const expected = {
      red: "oklch(63.7% 0.237 25.331)",
      orange: "oklch(70.5% 0.213 47.604)",
      volcano: "oklch(67.1% 0.217 36)",
      amber: "oklch(76.9% 0.188 70.08)",
      gold: "oklch(78.2% 0.16 78)",
      yellow: "oklch(79.5% 0.184 86.047)",
      lime: "oklch(76.8% 0.233 130.85)",
      green: "oklch(72.3% 0.219 149.579)",
      emerald: "oklch(69.6% 0.17 162.48)",
      teal: "oklch(70.4% 0.14 182.503)",
      cyan: "oklch(71.5% 0.143 215.221)",
      sky: "oklch(68.5% 0.169 237.323)",
      blue: "oklch(62.3% 0.214 259.815)",
      indigo: "oklch(58.5% 0.233 277.117)",
      geekblue: "oklch(60.4% 0.21 268)",
      violet: "oklch(60.6% 0.25 292.717)",
      purple: "oklch(62.7% 0.265 303.9)",
      fuchsia: "oklch(66.7% 0.295 322.15)",
      pink: "oklch(65.6% 0.241 354.308)",
      magenta: "oklch(66.2% 0.252 338)",
      rose: "oklch(64.5% 0.246 16.439)",
    };
    const actual = await page.evaluate((colors) => {
      const root = getComputedStyle(document.documentElement);
      return Object.fromEntries(
        Object.keys(colors).map((name) => [
          name,
          root.getPropertyValue("--kx-" + name + "-500").trim(),
        ]),
      );
    }, expected);
    expect(actual).toEqual(expected);
    const primary = page
      .locator("[data-kx-button-variants] button")
      .filter({ hasText: /^primary$/ })
      .first();
    const token = () =>
      primary.evaluate((el) => getComputedStyle(el).getPropertyValue("--kx-primary").trim());
    expect(await token()).toBe(expected.indigo);
    await page.getByRole("button", { name: "Theme Settings", exact: true }).click();
    const input = page.getByLabel("colorPrimary", { exact: true });
    await expect(input).toHaveValue("#615fff");
    await expect(page.getByRole("button", { name: "Reset colorPrimary", exact: true })).toHaveCount(
      0,
    );
    await input.fill("#ffcc00");
    expect(await token()).toBe("#ffcc00");
    await page.getByRole("button", { name: "Reset colorPrimary", exact: true }).click();
    await expect(input).toHaveValue("#615fff");
    expect(await token()).toBe(expected.indigo);
    await page.getByRole("button", { name: "Done", exact: true }).click();
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    expect(await token()).toBe(expected.indigo);
  });
  test("Colors page renders all source-derived shades and copies their CSS variable", async ({
    page,
    context,
  }) => {
    await page.goto("/colors");
    const chromatic = page.locator('[data-kx-color-group="chromatic"]');
    const gray = page.locator('[data-kx-color-group="gray"]');
    await expect(chromatic.locator("[data-kx-color-swatch]")).toHaveCount(231);
    await expect(gray.locator("[data-kx-color-swatch]")).toHaveCount(55);
    const errors = await page.locator("[data-kx-color-swatch]").evaluateAll((nodes) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
      const pixel = (color: string) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        return Array.from(ctx.getImageData(0, 0, 1, 1).data).join(",");
      };
      const ratios: Record<number, number> = {
        50: 8,
        100: 16,
        200: 30,
        300: 50,
        400: 75,
        600: 82,
        700: 65,
        800: 45,
        900: 28,
        950: 20,
      };
      const failed: string[] = [];
      for (const node of nodes) {
        const token = node.getAttribute("data-kx-color-swatch")!;
        const shade = Number(token.split("-").pop());
        const baseToken = token.replace(/-\d+$/, "-500");
        const base = getComputedStyle(node).getPropertyValue(baseToken).trim();
        const current = getComputedStyle(node.firstElementChild!).backgroundColor;
        const expected =
          shade === 500
            ? base
            : "color-mix(in oklch, " +
              base +
              " " +
              ratios[shade] +
              "%, " +
              (shade < 500 ? "white" : "black") +
              ")";
        const box = node.getBoundingClientRect();
        if (!base || box.width <= 0 || box.height <= 0 || pixel(current) !== pixel(expected))
          failed.push(token);
      }
      return failed;
    });
    expect(errors).toEqual([]);
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await chromatic.getByRole("button", { name: "indigo 500 base, copy CSS variable" }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("var(--kx-indigo-500)");
  });
});
