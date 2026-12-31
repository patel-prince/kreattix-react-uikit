import { expect, test } from "@playwright/test";
import axe from "axe-core";

test.describe("Switch in a real browser", () => {
  test.describe.configure({ timeout: 90000 });
  test.beforeEach(async ({ page }) => {
    await page.goto("/switch");
    await expect(page.locator("[data-kx-switch-playground]")).toBeVisible();
  });

  test("default-first playground and exact JSX, state changes and Reset", async ({ page }) => {
    const playground = page.locator("[data-kx-switch-playground]");
    const sw = playground.getByRole("switch", { name: "Switch", exact: true });
    await expect(sw).not.toBeChecked();
    await sw.click();
    await expect(sw).toBeChecked();
    await playground.getByLabel("size", { exact: true }).selectOption("lg");
    await expect(sw).toBeChecked();
    await playground.getByRole("button", { name: "State & form", exact: true }).click();
    await playground.getByLabel("defaultChecked", { exact: true }).selectOption("true");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("switch-playground-code");
    await expect(code).toContainText('size="lg"');
    await expect(code).toContainText("defaultChecked");
    await expect(code).toContainText('aria-label="Switch"');
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(sw).not.toBeChecked();
    await expect(sw).toHaveJSProperty("tagName", "BUTTON");
  });

  test("keyboard activation, label click, controlled state, disabled and read-only", async ({
    page,
  }) => {
    const states = page.locator('[data-demo="switch-states"]');
    const sw = states.getByRole("switch", { name: "Off", exact: true });
    await sw.focus();
    await page.keyboard.press("Space");
    await expect(sw).toBeChecked();
    await expect(sw).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(sw).not.toBeChecked();
    await states.getByText("Off", { exact: true }).click();
    await expect(sw).toBeChecked();
    await expect(states.getByRole("switch", { name: "Disabled off" })).toBeDisabled();
    const readOnly = states.getByRole("switch", { name: "Read-only" });
    await expect(readOnly).toHaveAttribute("aria-readonly", "true");
    await readOnly.focus();
    await page.keyboard.press("Space");
    await readOnly.click();
    await expect(readOnly).toBeChecked();
    const controlled = page.getByRole("switch", { name: "Controlled notifications" });
    await controlled.click();
    await expect(controlled).toBeChecked();
  });

  test("native required validation, submission, uncheckedValue, disabled/read-only and reset", async ({
    page,
  }) => {
    const form = page.locator('[data-demo="switch-native-form"]');
    const agreement = form.getByRole("switch", { name: "Accept terms" });
    const notifications = form.getByRole("switch", { name: "Email updates" });
    const result = form.locator('[data-demo="switch-form-result"]');
    await expect(agreement).toHaveAttribute("aria-required", "true");
    await form.getByRole("button", { name: "Submit switch form" }).click();
    await expect(result).toHaveText("Not submitted");
    expect(await form.evaluate((node: HTMLFormElement) => node.checkValidity())).toBe(false);
    await agreement.click();
    await notifications.click();
    await form.getByRole("button", { name: "Submit switch form" }).click();
    await expect(result).toHaveText('{"agreement":"on","notifications":"no","readonly":"on"}');
    await form.getByRole("button", { name: "Reset switch form" }).click();
    await expect(agreement).not.toBeChecked();
    await expect(notifications).toBeChecked();
    await expect(result).toHaveText("Not submitted");
  });

  test("all track sizes, symmetric thumb travel, logical RTL and scaled geometry", async ({
    page,
  }) => {
    const sizes = page.locator('[data-demo="switch-sizes"]');
    for (const [name, width, height] of [
      ["sm", 32, 18],
      ["md", 40, 22],
      ["lg", 48, 26],
    ] as const) {
      const sw = sizes.getByRole("switch", { name, exact: true });
      await expect(sw).toBeChecked();
      await expect
        .poll(() =>
          sw.evaluate((node) => {
            const track = node.getBoundingClientRect(),
              thumb = node.firstElementChild!.getBoundingClientRect();
            return [
              Math.round(track.width),
              Math.round(track.height),
              Math.round(thumb.width),
              Math.round(track.right - thumb.right),
              Math.round(thumb.top - track.top),
            ];
          }),
        )
        .toEqual([width, height, height - 4, 2, 2]);
      await sw.click();
      await expect
        .poll(() =>
          sw.evaluate((node) =>
            Math.round(
              node.firstElementChild!.getBoundingClientRect().left -
                node.getBoundingClientRect().left,
            ),
          ),
        )
        .toBe(2);
      await sw.evaluate((node) => node.parentElement!.style.setProperty("--kx-scale", "1.5"));
      await expect
        .poll(() =>
          sw.evaluate((node) => {
            const track = node.getBoundingClientRect(),
              thumb = node.firstElementChild!.getBoundingClientRect();
            return [
              Math.round(track.width),
              Math.round(track.height),
              Math.round(thumb.left - track.left),
              Math.round(thumb.top - track.top),
            ];
          }),
        )
        .toEqual([width * 1.5, height * 1.5, 3, 3]);
    }
    const rtl = page.getByRole("switch", { name: "RTL direction" });
    await expect(rtl).toBeChecked();
    await expect
      .poll(() =>
        rtl.evaluate((node) =>
          Math.round(
            node.firstElementChild!.getBoundingClientRect().left -
              node.getBoundingClientRect().left,
          ),
        ),
      )
      .toBe(2);
    await rtl.click();
    await expect
      .poll(() =>
        rtl.evaluate((node) =>
          Math.round(
            node.getBoundingClientRect().right -
              node.firstElementChild!.getBoundingClientRect().right,
          ),
        ),
      )
      .toBe(2);
  });

  test("mobile layout, reduced motion, stable focus and minimum pointer target", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const playground = page.locator("[data-kx-switch-playground]");
    const workspace = playground.getByTestId("switch-playground-workspace");
    expect(
      await workspace.evaluate((node) => {
        const [preview, controls] = Array.from(node.children).map((el) =>
          el.getBoundingClientRect(),
        );
        return {
          stacked: controls.top >= preview.bottom - 1,
          fits: node.scrollWidth <= node.clientWidth + 1,
        };
      }),
    ).toEqual({ stacked: true, fits: true });
    await playground.getByLabel("size", { exact: true }).selectOption("sm");
    const sw = playground.getByRole("switch", { name: "Switch", exact: true });
    const geometry = await sw.evaluate((node) => ({
      target: getComputedStyle(node, "::before").blockSize,
      transition: getComputedStyle(node).transitionDuration,
      thumbTransition: getComputedStyle(node.firstElementChild!).transitionDuration,
    }));
    expect(parseFloat(geometry.target)).toBeGreaterThanOrEqual(24);
    expect(geometry.transition).toBe("0s");
    expect(geometry.thumbTransition).toBe("0s");
    await sw.focus();
    await page.keyboard.press("Space");
    await expect(sw).toBeChecked();
    await expect(sw).toBeFocused();
  });

  test("semantic checked perimeter, clean white thumb and contrast across all colors and themes", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const gallery = page.locator('[data-demo="switch-colors"]');
    const names = ["primary", "success", "warning", "danger", "info", "neutral"];
    async function audit(name: string, checked: boolean) {
      const control = gallery.getByRole("switch", { name, exact: true });
      const result = await control.evaluate((node, checked) => {
        const track = getComputedStyle(node);
        const thumb = getComputedStyle(node.firstElementChild!);
        const canvas = document.createElement("canvas").getContext("2d")!;
        function rgb(color: string) {
          canvas.clearRect(0, 0, 1, 1);
          canvas.fillStyle = color;
          canvas.fillRect(0, 0, 1, 1);
          return Array.from(canvas.getImageData(0, 0, 1, 1).data).slice(0, 3);
        }
        function luminance(color: string) {
          return rgb(color)
            .map((v) => v / 255)
            .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
            .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
        }
        function contrast(a: string, b: string) {
          const x = luminance(a),
            y = luminance(b);
          return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
        }
        let ancestor = node.parentElement;
        let background = "rgb(255, 255, 255)";
        while (ancestor) {
          const candidate = getComputedStyle(ancestor).backgroundColor;
          if (candidate !== "rgba(0, 0, 0, 0)") {
            background = candidate;
            break;
          }
          ancestor = ancestor.parentElement;
        }
        const perimeter = track.boxShadow.slice(0, track.boxShadow.indexOf(" 0px"));
        const token = track.getPropertyValue(checked ? "--kx-sw-color" : "--kx-text-muted").trim();
        return {
          perimeterMatches: rgb(perimeter).join(",") === rgb(token).join(","),
          thumb: rgb(thumb.backgroundColor),
          thumbBorder: thumb.borderTopWidth,
          thumbContrast: contrast(track.backgroundColor, thumb.backgroundColor),
          surroundingContrast: Math.max(
            contrast(track.backgroundColor, background),
            contrast(perimeter, background),
          ),
        };
      }, checked);
      expect(
        result.perimeterMatches,
        `${name} ${checked ? "checked" : "unchecked"} perimeter`,
      ).toBe(true);
      expect(result.thumb).toEqual([255, 255, 255]);
      expect(result.thumbBorder).toBe("0px");
      expect(result.thumbContrast).toBeGreaterThanOrEqual(3);
      expect(result.surroundingContrast).toBeGreaterThanOrEqual(3);
    }
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        await page.waitForTimeout(250);
      }
      for (const name of names) {
        const control = gallery.getByRole("switch", { name, exact: true });
        await expect(control).toBeChecked();
        await audit(name, true);
        await control.click();
        await audit(name, false);
        await control.click();
      }
    }
  });
  test("Switch examples, native controls and playground pass axe in light and dark", async ({
    page,
  }) => {
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        await page.waitForTimeout(250);
      }
      const form = page.locator('[data-demo="switch-native-form"]');
      const submit = form.getByRole("button", { name: "Submit switch form" });
      await expect(submit).toHaveCSS(
        "color",
        theme === "light" ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)",
      );
      const reset = form.getByRole("button", { name: "Reset switch form" });
      await expect(reset).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      expect(
        await reset.evaluate((node) => {
          const style = getComputedStyle(node);
          const canvas = document.createElement("canvas").getContext("2d")!;
          function rgb(color: string) {
            canvas.clearRect(0, 0, 1, 1);
            canvas.fillStyle = color;
            canvas.fillRect(0, 0, 1, 1);
            return Array.from(canvas.getImageData(0, 0, 1, 1).data).join(",");
          }
          return (
            rgb(style.color) === rgb(style.borderColor) &&
            rgb(style.color) === rgb(style.getPropertyValue("--kx-text-muted").trim())
          );
        }),
      ).toBe(true);
      const violations = await page.evaluate(async () => {
        const checker = (window as unknown as { axe: typeof axe }).axe;
        const results = await checker.run({
          include: [
            "[data-kx-switch-playground]",
            '[data-demo="switch-sizes"]',
            '[data-demo="switch-colors"]',
            '[data-demo="switch-states"]',
            '[data-demo="switch-native-form"]',
          ],
        });
        return results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
      });
      expect(violations).toEqual([]);
    }
  });
});
