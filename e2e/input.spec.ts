import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";

async function openInputPage(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Input", exact: true }).click();
  await expect(page.locator("[data-kx-input-default]")).toBeVisible();
}

function inputDemo(page: Page, section: string, label: string) {
  return page.locator(`[data-kx-input-${section}] input[data-demo="${label}"]`);
}

function wrapper(input: ReturnType<Page["locator"]>) {
  return input.locator("xpath=..");
}

test.describe("Input in a real browser", () => {
  test("actual defaults, variants, sizes, and radius use shared tokens", async ({ page }) => {
    await openInputPage(page);
    const initial = inputDemo(page, "default", "Default");
    await expect(initial).toHaveValue("");
    await expect(initial).not.toHaveAttribute("placeholder", /./);
    await expect(wrapper(initial)).toHaveClass(/variant-outline/);
    await expect(wrapper(initial)).toHaveCSS("height", "38px");
    for (const variant of ["outline", "filled", "ghost"]) {
      await expect(wrapper(inputDemo(page, "variants", variant))).toHaveClass(
        new RegExp("variant-" + variant),
      );
    }
    for (const [size, height] of [
      ["sm", "32px"],
      ["md", "38px"],
      ["lg", "44px"],
    ]) {
      await expect(wrapper(inputDemo(page, "sizes", size))).toHaveCSS("height", height);
    }
    await expect(wrapper(inputDemo(page, "radius", "none"))).toHaveCSS(
      "border-top-left-radius",
      "0px",
    );
    await expect(wrapper(inputDemo(page, "radius", "full"))).toHaveCSS(
      "border-top-left-radius",
      "9999px",
    );
  });

  test("error semantics, read-only and disabled native behavior", async ({ page }) => {
    await openInputPage(page);
    const error = inputDemo(page, "status", "error");
    await expect(error).toHaveAttribute("aria-invalid", "true");
    await expect(wrapper(error)).toHaveClass(/error/);
    const success = inputDemo(page, "status", "success");
    await expect(wrapper(success)).toHaveClass(/success/);
    await expect(success).not.toHaveAttribute("aria-invalid", "true");
    await expect(inputDemo(page, "disabled", "disabled")).toBeDisabled();
    const readOnly = inputDemo(page, "readonly", "readOnly");
    await expect(readOnly).toHaveAttribute("readonly", "");
    await expect(wrapper(readOnly).getByRole("button", { name: "Clear input" })).toHaveCount(0);
  });

  test("uncontrolled and controlled clear update native value and restore focus", async ({
    page,
  }) => {
    await openInputPage(page);
    for (const input of [
      inputDemo(page, "clearable", "clearable"),
      inputDemo(page, "controlled", "controlled"),
    ]) {
      const clear = wrapper(input).getByRole("button", { name: "Clear input" });
      await expect(clear).toBeVisible();
      await expect(clear).toHaveCSS("min-width", "24px");
      await clear.click();
      await expect(input).toHaveValue("");
      await expect(input).toBeFocused();
      await expect(clear).toHaveCount(0);
      await input.fill("typed value");
      await expect(clear).toBeVisible();
      await clear.focus();
      await page.keyboard.press("Enter");
      await expect(input).toHaveValue("");
      await expect(input).toBeFocused();
    }
  });

  test("full width and logical icon placement work without duplicating labels", async ({
    page,
  }) => {
    await openInputPage(page);
    const wide = wrapper(inputDemo(page, "fullwidth", "fullWidth"));
    const widths = await wide.evaluate((el) => ({
      width: el.getBoundingClientRect().width,
      available: el.parentElement!.getBoundingClientRect().width,
    }));
    expect(Math.abs(widths.width - widths.available)).toBeLessThan(2);
    const first = inputDemo(page, "icons", "startIcon");
    const last = inputDemo(page, "icons", "endIcon");
    for (const [input, start] of [
      [first, true],
      [last, false],
    ] as const) {
      const icon = wrapper(input).locator("span svg").first();
      const inputBox = (await input.boundingBox())!;
      const iconBox = (await icon.boundingBox())!;
      expect(start ? iconBox.x < inputBox.x : iconBox.x > inputBox.x).toBe(true);
    }
    await expect(first).toHaveAccessibleName("Search input");
    await expect(last).toHaveAccessibleName("Mail input");
    for (const dir of ["ltr", "rtl"]) {
      const input = inputDemo(page, "rtl", dir);
      const root = wrapper(input);
      await expect(root).toHaveAttribute("dir", dir);
      await expect(input).toHaveAttribute("dir", dir);
      const icon = root.locator("span svg").first();
      const inputBox = (await input.boundingBox())!;
      const iconBox = (await icon.boundingBox())!;
      expect(dir === "ltr" ? iconBox.x < inputBox.x : iconBox.x > inputBox.x).toBe(true);
    }
  });

  test("shared playground begins blank, emits only selected props, and resets typed text", async ({
    page,
  }) => {
    await openInputPage(page);
    const playground = page.locator("[data-kx-input-playground]");
    const preview = playground.getByTestId("input-playground-preview");
    await expect(preview).toHaveValue("");
    await playground.getByLabel("variant", { exact: true }).selectOption("filled");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    const code = playground.getByTestId("input-playground-code");
    await expect(code).toContainText('variant="filled"');
    await expect(code).not.toContainText("size=");
    await playground.getByRole("button", { name: "Show Preview", exact: true }).click();
    await preview.fill("typed text");
    await expect(preview).toHaveValue("typed text");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(preview).toHaveValue("");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    await expect(code).not.toContainText("variant=");
  });

  test("prefix, suffix, and character count preserve plain native values", async ({ page }) => {
    await openInputPage(page);
    const prefix = inputDemo(page, "adornments", "prefix");
    const suffix = inputDemo(page, "adornments", "suffix");
    await expect(prefix).toHaveValue("");
    await expect(suffix).toHaveValue("");
    await expect(wrapper(prefix)).toContainText("$");
    await expect(wrapper(suffix)).toContainText("kg");
    const count = inputDemo(page, "count", "maxLength");
    await expect(wrapper(count)).toContainText("8 / 20");
    await count.fill("abc");
    await expect(wrapper(count)).toContainText("3 / 20");
    await expect(count).toHaveAccessibleDescription(/3 \/ 20/);
    await count.fill("");
    await expect(wrapper(count)).toContainText("0 / 20");
  });

  test("password visibility toggles without replacing the native input or losing its value", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Input.Password", exact: true }).click();
    await expect(page.locator("[data-kx-input-password]")).toBeVisible();
    const password = inputDemo(page, "password", "password");
    await expect(password).toHaveAttribute("type", "password");
    await password.fill("test-only-password");
    const root = wrapper(password);
    await root.getByRole("button", { name: "Show password" }).click();
    await expect(password).toHaveAttribute("type", "text");
    await expect(password).toHaveValue("test-only-password");
    await root.getByRole("button", { name: "Hide password" }).focus();
    await page.keyboard.press("Enter");
    await expect(password).toHaveAttribute("type", "password");
    await expect(password).toHaveValue("test-only-password");
  });

  test("Password playground reset, read-only and disabled semantics, and accessibility", async ({
    page,
  }) => {
    await page.goto("/input-password");
    const playground = page.locator("[data-kx-inputpassword-playground]");
    const preview = playground.getByTestId("input-password-playground-preview");
    await expect(preview).toHaveValue("");
    await expect(preview).toHaveAttribute("type", "password");
    await preview.fill("demo-password");
    await wrapper(preview).getByRole("button", { name: "Show password" }).click();
    await expect(preview).toHaveAttribute("type", "text");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(preview).toHaveAttribute("type", "password");
    await expect(preview).toHaveValue("");
    const disabled = inputDemo(page, "password", "disabled");
    await expect(disabled).toBeDisabled();
    await expect(wrapper(disabled).getByRole("button", { name: "Show password" })).toBeDisabled();
    const readOnly = inputDemo(page, "password", "readonly");
    await expect(readOnly).toHaveAttribute("readonly", "");
    await wrapper(readOnly).getByRole("button", { name: "Show password" }).click();
    await expect(readOnly).toHaveAttribute("type", "text");
    await expect(readOnly).toHaveAttribute("readonly", "");
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      const violations = await page.evaluate(async () => {
        const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
        const result = await axeGlobal.run("[data-kx-input-password]", {
          runOnly: {
            type: "rule",
            values: ["label", "button-name", "aria-valid-attr", "aria-valid-attr-value"],
          },
        });
        return result.violations.map((item) => item.id);
      });
      expect(violations).toEqual([]);
    }
  });

  test("Password optional feedback and controlled visibility work in the dedicated docs", async ({
    page,
  }) => {
    await page.goto("/input-password");
    const caps = page.locator("[data-kx-input-password-capslock] input[data-demo='capslock']");
    const optOut = page.locator(
      "[data-kx-input-password-capslock] input[data-demo='capslock-off']",
    );
    const setCaps = async (field: ReturnType<Page["locator"]>, enabled: boolean) => {
      await field.focus();
      await field.evaluate((el, active) => {
        el.dispatchEvent(
          new KeyboardEvent("keydown", { key: "A", bubbles: true, modifierCapsLock: active }),
        );
      }, enabled);
    };
    await caps.focus();
    const capsField = wrapper(caps);
    const capsHeight = (await capsField.boundingBox())!.height;
    const capsClasses = await capsField.getAttribute("class");
    const icon = capsField.locator("[data-kx-password-caps-icon]");
    const bubble = page.locator("[data-kx-password-caps-bubble]");
    await expect(icon).toBeHidden();
    await setCaps(caps, true);
    await expect(icon).toBeVisible();
    await expect(bubble).toBeVisible();
    await expect(bubble).toHaveText("Caps Lock is on");
    await expect(bubble).toHaveCSS("position", "absolute");
    await expect(bubble).toHaveCSS("pointer-events", "none");
    await expect(caps).toBeFocused();
    expect((await capsField.boundingBox())!.height).toBe(capsHeight);
    expect(await capsField.getAttribute("class")).toBe(capsClasses);
    await expect(caps).toHaveAccessibleDescription(/Caps Lock is on/);
    await setCaps(caps, false);
    await expect(icon).toBeHidden();
    await expect(bubble).toBeHidden();
    await expect(page.getByText("Caps Lock is on", { exact: true })).toHaveCount(0);
    await setCaps(optOut, true);
    await expect(page.getByText("Caps Lock is on", { exact: true })).toHaveCount(0);

    const meter = page.locator("[data-kx-input-password-strength]");
    const strength = meter.locator("input[data-demo='strength']");
    await expect(meter.getByRole("status").filter({ hasText: "Password strength:" })).toHaveText(
      "Password strength: Not rated",
    );
    for (const [value, rating] of [
      ["abc", "Weak"],
      ["mango42x", "Medium"],
      ["J7!vR3#tQ9@aK2", "Strong"],
    ]) {
      await strength.fill(value);
      await expect(meter.getByRole("status").filter({ hasText: "Password strength:" })).toHaveText(
        "Password strength: " + rating,
      );
      await expect(strength).toHaveAccessibleDescription(
        new RegExp("Password strength: " + rating),
      );
    }
    await strength.fill("");
    await expect(meter.getByRole("status").filter({ hasText: "Password strength:" })).toHaveText(
      "Password strength: Not rated",
    );

    const visibility = page.locator("[data-kx-input-password-visibility]");
    const initialVisible = visibility.locator("input[data-demo='default-visible']");
    await expect(initialVisible).toHaveAttribute("type", "text");
    const controlled = visibility.locator("input[data-demo='controlled-visibility']");
    await expect(controlled).toHaveAttribute("type", "password");
    await wrapper(controlled).getByRole("button", { name: "Show password" }).click();
    await expect(controlled).toHaveAttribute("type", "text");
    await wrapper(controlled).getByRole("button", { name: "Hide password" }).click();
    await expect(controlled).toHaveAttribute("type", "password");
  });

  test("native input and clear controls retain accessible names across themes", async ({
    page,
  }) => {
    await openInputPage(page);
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      const violations = await page.evaluate(async () => {
        const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
        const result = await axeGlobal.run("[data-kx-input-gallery], [data-kx-input-controlled]", {
          runOnly: {
            type: "rule",
            values: ["label", "button-name", "aria-valid-attr", "aria-valid-attr-value"],
          },
        });
        return result.violations.map((item) => item.id);
      });
      expect(violations).toEqual([]);
    }
  });
});
