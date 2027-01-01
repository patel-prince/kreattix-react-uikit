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
    await playground.getByLabel("variant", { exact: true }).selectOption("thin");
    await expect(sw).toBeChecked();
    await expect(sw.locator("..")).toHaveClass(/variant-thin/);
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    await expect(playground.getByTestId("switch-playground-code")).toContainText('variant="thin"');
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await playground.getByLabel("variant", { exact: true }).selectOption("default");
    // Show Code unmounts the uncontrolled preview; re-enable to check appearance-only updates.
    await expect(sw).not.toBeChecked();
    await sw.click();
    await expect(sw).toBeChecked();
    await expect(sw.locator("..")).not.toHaveClass(/variant-thin/);
    await playground.getByLabel("size", { exact: true }).selectOption("lg");
    await expect(sw).toBeChecked();
    await playground.getByRole("button", { name: "State & form", exact: true }).click();
    await playground.getByLabel("defaultChecked", { exact: true }).selectOption("true");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("switch-playground-code");
    await expect(code).toContainText('size="lg"');
    await expect(code).toContainText("defaultChecked");
    await expect(code).toContainText('aria-label="Switch"');
    await expect(code).not.toContainText('variant="default"');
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
    const readOnly = states.getByRole("switch", { name: "Read-only", exact: true });
    await expect(readOnly).toHaveAttribute("aria-readonly", "true");
    await readOnly.focus();
    await page.keyboard.press("Space");
    await readOnly.click();
    await expect(readOnly).toBeChecked();
    const thin = states.getByRole("switch", { name: "Thin off" });
    await thin.focus();
    await page.keyboard.press("Space");
    await expect(thin).toBeChecked();
    await expect(thin).toBeFocused();
    await expect(thin).toHaveCSS("outline-width", "2px");
    await expect(states.getByRole("switch", { name: "Thin disabled" })).toBeDisabled();
    const thinReadOnly = states.getByRole("switch", { name: "Thin read-only" });
    await thinReadOnly.click();
    await expect(thinReadOnly).toBeChecked();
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
    for (const [name, width, height, gap] of [
      ["sm", 32, 18, 3],
      ["md", 40, 22, 3],
      ["lg", 48, 26, 3],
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
        .toEqual([width, height, height - gap * 2, gap, gap]);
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
        .toBe(gap);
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
        .toEqual([width * 1.5, height * 1.5, Math.round(gap * 1.5), Math.round(gap * 1.5)]);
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
      .toBe(3);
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
      .toBe(3);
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
    await playground.getByLabel("variant", { exact: true }).selectOption("thin");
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

  test("both variants, every size, direction, state and theme retain exact track/thumb geometry", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        await page.waitForTimeout(250);
      }
      for (const variant of ["default", "thin"]) {
        const thin = variant === "thin";
        const sizes = page.locator(`[data-demo="switch${thin ? "-thin" : ""}-sizes"]`);
        for (const [name, width, defaultHeight, thinHeight, defaultGap, thinControlHeight] of [
          ["sm", 32, 18, 12, 3, 18],
          ["md", 40, 22, 14, 3, 22],
          ["lg", 48, 26, 16, 3, 26],
        ] as const) {
          const height = thin ? thinControlHeight : defaultHeight;
          const control = sizes.getByRole("switch", { name, exact: true });
          for (const dir of ["ltr", "rtl"]) {
            await control.evaluate((node, direction) => (node.parentElement!.dir = direction), dir);
            let layoutHeight: number | undefined;
            for (const checked of [true, false]) {
              if ((await control.isChecked()) !== checked) await control.click();
              const g = await control.evaluate((node, thin) => {
                const root = node.getBoundingClientRect(),
                  thumb = node.firstElementChild!.getBoundingClientRect();
                const wrap = node.parentElement!.getBoundingClientRect();
                const label = node.parentElement!.querySelector("label")!.getBoundingClientRect();
                const track = getComputedStyle(node, thin ? "::after" : null);
                const matrix = thin ? new DOMMatrixReadOnly(track.transform) : null;
                const trackHeight = parseFloat(track.height);
                const insetTop = thin ? parseFloat(track.top) + (matrix?.m42 ?? 0) : 0;
                return {
                  width: root.width,
                  height: root.height,
                  thumbWidth: thumb.width,
                  thumbHeight: thumb.height,
                  trackWidth: parseFloat(track.width),
                  trackHeight,
                  trackTop: insetTop,
                  trackLeft: thin ? parseFloat(track.left) : 0,
                  trackRight: thin ? parseFloat(track.right) : 0,
                  trackBottom: root.height - insetTop - trackHeight,
                  left: thumb.left - root.left,
                  right: root.right - thumb.right,
                  top: thumb.top - root.top,
                  bottom: root.bottom - thumb.bottom,
                  layoutHeight: wrap.height,
                  gap:
                    getComputedStyle(node).direction === "rtl"
                      ? root.left - label.right
                      : label.left - root.right,
                  target: parseFloat(getComputedStyle(node, "::before").blockSize),
                  overflow: getComputedStyle(node).overflow,
                };
              }, thin);
              const inset = thin ? 0 : defaultGap,
                travel = width - height,
                trackHeight = thin ? thinHeight : height;
              const overhang = (height - trackHeight) / 2;
              const atRight = (dir === "ltr") === checked;
              expect(g.width).toBe(width);
              expect(g.height).toBe(height);
              expect(g.thumbWidth).toBe(height - inset * 2);
              expect(g.thumbHeight).toBe(height - inset * 2);
              expect(g.trackWidth).toBe(width - overhang * 2);
              expect(g.trackLeft).toBe(overhang);
              expect(g.trackRight).toBe(overhang);
              expect(g.trackHeight).toBe(trackHeight);
              expect(g.trackTop).toBe(overhang);
              expect(g.trackBottom).toBe(overhang);
              expect(g.left).toBe(atRight ? inset + travel : inset);
              expect(g.right).toBe(atRight ? inset : inset + travel);
              expect(g.top).toBe(inset);
              expect(g.bottom).toBe(inset);
              if (thin) {
                const capCenter = atRight
                  ? width - g.trackRight - trackHeight / 2
                  : g.trackLeft + trackHeight / 2;
                expect(g.left + g.thumbWidth / 2).toBe(capCenter);
                expect(atRight ? g.trackRight - g.right : g.trackLeft - g.left).toBe(overhang);
              }
              expect(g.gap).toBeCloseTo(8, 0);
              expect(g.target).toBeGreaterThanOrEqual(24);
              expect(g.overflow).toBe("visible");
              if (layoutHeight === undefined) layoutHeight = g.layoutHeight;
              else expect(g.layoutHeight).toBe(layoutHeight);
            }
          }
          if (thin) {
            await control.evaluate((node) =>
              node.parentElement!.style.setProperty("--kx-scale", "1.5"),
            );
            expect(
              await control.evaluate((node) => {
                const root = node.getBoundingClientRect(),
                  thumb = node.firstElementChild!.getBoundingClientRect();
                return [
                  root.width,
                  root.height,
                  thumb.width,
                  parseFloat(getComputedStyle(node, "::after").height),
                  parseFloat(getComputedStyle(node, "::after").width),
                ];
              }),
            ).toEqual([
              width * 1.5,
              height * 1.5,
              height * 1.5,
              thinHeight * 1.5,
              (width - height + thinHeight) * 1.5,
            ]);
            await control.evaluate((node) =>
              node.parentElement!.style.removeProperty("--kx-scale"),
            );
          }
          await control.evaluate((node) => node.parentElement!.removeAttribute("dir"));
          if (!(await control.isChecked())) await control.click();
        }
      }
    }
  });

  test("exact semantic track fill and perimeter, theme thumb and measured contrast for all colors", async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const names = ["primary", "success", "warning", "danger", "info", "neutral"];
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        await page.waitForTimeout(250);
      }
      for (const variant of ["default", "thin"]) {
        const thin = variant === "thin";
        const gallery = page.locator(`[data-demo="switch${thin ? "-thin" : ""}-colors"]`);
        for (const name of names) {
          const control = gallery.getByRole("switch", { name, exact: true });
          for (const checked of [true, false]) {
            if ((await control.isChecked()) !== checked) await control.click();
            const result = await control.evaluate(
              (node, { checked, thin }) => {
                const track = getComputedStyle(node, thin ? "::after" : null);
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
                // The perimeter is part of the single painted track background.
                const token = track
                  .getPropertyValue(checked ? "--kx-sw-color" : "--kx-text-muted")
                  .trim();
                return {
                  onePaintedTrack: track.boxShadow === "none" && track.borderTopWidth === "0px",
                  fillMatches: rgb(track.backgroundColor).join(",") === rgb(token).join(","),
                  thumb: rgb(thumb.backgroundColor),
                  thumbBorder: thumb.borderTopWidth,
                  thumbBorderMatches: rgb(thumb.borderTopColor).join(",") === rgb(token).join(","),
                  thumbShadow: thumb.boxShadow,
                  thumbContrast: contrast(track.backgroundColor, thumb.backgroundColor),
                  surroundingContrast: contrast(track.backgroundColor, background),
                };
              },
              { checked, thin },
            );
            const context = `${theme} ${variant} ${name} ${checked ? "checked" : "unchecked"}`;
            expect(result.onePaintedTrack, context).toBe(true);
            expect(result.fillMatches, context).toBe(true);
            expect(result.thumb).toEqual(theme === "light" ? [255, 255, 255] : [0, 0, 0]);
            expect(result.thumbBorder).toBe(thin ? "2px" : "0px");
            if (thin) {
              expect(result.thumbBorderMatches, context).toBe(true);
              expect(result.thumbShadow).toBe("none");
            }
            // The requested exact accent/white thumb on bright light-mode tracks is
            // intentionally preserved; report its measured contrast rather than hiding it.
            const intentionalBrightLight =
              checked && theme === "light" && ["success", "warning", "info"].includes(name);
            if (intentionalBrightLight) {
              testInfo.annotations.push({
                type: "known-contrast-limitation",
                description: `${context}: thumb ${result.thumbContrast.toFixed(2)}:1; surround ${result.surroundingContrast.toFixed(2)}:1`,
              });
            } else {
              expect(result.thumbContrast, context).toBeGreaterThanOrEqual(3);
              expect(result.surroundingContrast, context).toBeGreaterThanOrEqual(3);
            }
          }
          await control.click();
        }
      }
    }
  });
  test("single painted perimeter and fill transition together through every color and both variants", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
        await page.waitForTimeout(250);
      }
      for (const variant of ["default", "thin"]) {
        const thin = variant === "thin";
        const gallery = page.locator(`[data-demo="switch${thin ? "-thin" : ""}-colors"]`);
        for (const control of await gallery.getByRole("switch").all()) {
          const timing = await control.evaluate((node, thin) => {
            const track = getComputedStyle(node, thin ? "::after" : null);
            return [
              track.transitionProperty,
              track.transitionDuration,
              track.transitionTimingFunction,
              track.transitionDelay,
              track.getPropertyValue("--kx-duration-fast").trim(),
            ];
          }, thin);
          expect(timing[0]).toBe("background-color");
          expect(timing.slice(2, 4)).toEqual(["ease", "0s"]);
          const tokenSeconds = parseFloat(timing[4]) / (timing[4].endsWith("ms") ? 1000 : 1);
          expect(parseFloat(timing[1])).toBe(tokenSeconds);
          // Lengthen only the test animation so WAAPI can sample a deterministic midpoint.
          await control.evaluate((node) =>
            node.parentElement!.style.setProperty("--kx-duration-fast", "800ms"),
          );
          for (const next of [false, true]) {
            const sample = await control.evaluate(async (node, thin) => {
              const style = () => getComputedStyle(node, thin ? "::after" : null);
              const start = style().backgroundColor;
              (node as HTMLButtonElement).click();
              await new Promise(requestAnimationFrame);
              const frame = style().backgroundColor;
              const animations = node
                .getAnimations({ subtree: true })
                .filter(
                  (a) =>
                    a instanceof CSSTransition &&
                    (a.transitionProperty === "background-color" ||
                      (thin && /^border-.+-color$/.test(a.transitionProperty))),
                );
              if (animations.length !== (thin ? 5 : 1))
                throw new Error("Missing synchronized color transitions");
              for (const animation of animations) {
                animation.pause();
                animation.currentTime = Number(animation.effect!.getTiming().duration) / 2;
              }
              const middle = style().backgroundColor;
              const midBorder = getComputedStyle(node.firstElementChild!).borderTopColor;
              const onePaint = style().boxShadow === "none" && style().borderTopWidth === "0px";
              for (const animation of animations) animation.finish();
              await Promise.all(animations.map((animation) => animation.finished));
              const end = style().backgroundColor;
              const endBorder = getComputedStyle(node.firstElementChild!).borderTopColor;
              return { start, frame, middle, end, midBorder, endBorder, onePaint };
            }, thin);
            expect(sample.onePaint).toBe(true);
            expect(sample.frame).toBeTruthy();
            expect(sample.middle).not.toBe(sample.start);
            expect(sample.middle).not.toBe(sample.end);
            if (thin) {
              expect(sample.midBorder).toBe(sample.middle);
              expect(sample.endBorder).toBe(sample.end);
            }
            expect(sample.start).not.toBe(sample.end);
            if (next) await expect(control).toBeChecked();
            else await expect(control).not.toBeChecked();
          }
          await control.evaluate((node) =>
            node.parentElement!.style.removeProperty("--kx-duration-fast"),
          );
        }
      }
      const defaultThumb = page
        .locator('[data-demo="switch-sizes"] [role="switch"]')
        .first()
        .locator(":scope > span");
      const thinThumb = page
        .locator('[data-demo="switch-thin-sizes"] [role="switch"]')
        .first()
        .locator(":scope > span");
      const thinShadow = await thinThumb.evaluate((node) => getComputedStyle(node).boxShadow);
      const defaultShadow = await defaultThumb.evaluate((node) => getComputedStyle(node).boxShadow);
      expect(thinShadow).toBe("none");
      expect(defaultShadow).toMatch(/0px 1px 2px 0px$/);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const thin of [false, true]) {
      const control = page
        .locator(`[data-demo="switch${thin ? "-thin" : ""}-colors"] [role="switch"]`)
        .first();
      expect(
        await control.evaluate(
          (node, thin) => getComputedStyle(node, thin ? "::after" : null).transitionDuration,
          thin,
        ),
      ).toBe("0s");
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
            '[data-demo="switch-thin-sizes"]',
            '[data-demo="switch-thin-colors"]',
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
