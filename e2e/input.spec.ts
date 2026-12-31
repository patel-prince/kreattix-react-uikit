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

test.describe("Input.OTP", () => {
  test("single native code input supports typing, editing, paste and completion", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Input.OTP", exact: true }).click();
    const section = page.locator('[data-kx-input-otp-section="default"]');
    const input = section.getByRole("textbox", { name: "Verification code" });
    const root = wrapper(input);
    const slots = root.locator("[data-kx-otp-slot]");
    await expect(slots).toHaveCount(6);
    await expect(input).toHaveAttribute("autocomplete", "one-time-code");
    await expect(slots.first()).toHaveCSS("height", "38px");
    await expect(slots.first()).toHaveCSS("width", "38px");
    await input.focus();
    await page.keyboard.type("012345");
    await expect(input).toHaveValue("012345");
    expect(await slots.allTextContents()).toEqual(["0", "1", "2", "3", "4", "5"]);
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Backspace");
    await expect(input).toHaveValue("01235");
    await page.keyboard.press("Control+a");
    await page.keyboard.type("12a3");
    await expect(input).toHaveValue("123");
    await input.evaluate((node) => {
      const clipboard = new DataTransfer();
      clipboard.setData("text/plain", "00-12 34");
      node.dispatchEvent(
        new ClipboardEvent("paste", { clipboardData: clipboard, bubbles: true, cancelable: true }),
      );
    });
    await expect(input).toHaveValue("001234");
    const thirdCell = (await slots.nth(2).boundingBox())!;
    await page.mouse.click(thirdCell.x + thirdCell.width / 2, thirdCell.y + thirdCell.height / 2);
    await page.keyboard.type("9");
    await expect(input).toHaveValue("009234");
    await expect(input).toBeFocused();
    const controlled = page.getByRole("textbox", { name: "Controlled code" });
    await controlled.fill("000001");
    await expect(page.getByRole("status").filter({ hasText: "Code complete" })).toBeVisible();
    await controlled.press("Backspace");
    await expect(
      page.getByRole("status").filter({ hasText: "Enter the six-digit code" }),
    ).toBeVisible();
  });

  test("OTP playground, states and light/dark accessibility", async ({ page }) => {
    await page.goto("/input-otp");
    const playground = page.locator("[data-kx-inputotp-playground]");
    const preview = playground.getByTestId("input-otp-playground-preview");
    await expect(preview).toHaveValue("");
    await expect(wrapper(preview).locator("[data-kx-otp-slot]")).toHaveCount(6);
    await preview.fill("123456");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(preview).toHaveValue("");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    await expect(playground.locator("pre")).toContainText("Input.OTP");
    await expect(playground.locator("pre")).not.toContainText("length=");
    await expect(page.getByRole("textbox", { name: "Disabled", exact: true })).toBeDisabled();
    await expect(page.getByRole("textbox", { name: "Read only", exact: true })).toHaveAttribute(
      "readonly",
    );
    await expect(page.getByRole("textbox", { name: "Error", exact: true })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    const alpha = page.getByRole("textbox", { name: "Alphanumeric", exact: true });
    await alpha.fill("A1 B-Cd2");
    await expect(alpha).toHaveValue("A1BCd2");
    const masked = page.getByLabel("Masked code", { exact: true });
    await masked.fill("123456");
    await expect(masked).toHaveAttribute("type", "password");
    expect(await wrapper(masked).locator("[data-kx-otp-slot]").allTextContents()).toEqual(
      Array(6).fill("•"),
    );
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      const filled = page
        .locator('[data-kx-input-otp-section="default"]')
        .getByRole("textbox", { name: "Verification code" });
      await filled.fill("123456");
      await filled.focus();
      const slots = wrapper(filled).locator("[data-kx-otp-slot]");
      await expect(slots.first()).toHaveCSS("height", "38px");
      await expect(wrapper(filled).locator("[data-active]")).toHaveCount(1);
      await expect(filled).toHaveAccessibleName("Verification code");
      const violations = await page.evaluate(async () => {
        const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
        const result = await axeGlobal.run("[data-kx-input-otp-section]", {
          runOnly: {
            type: "rule",
            values: ["label", "aria-valid-attr", "aria-valid-attr-value", "color-contrast"],
          },
        });
        return result.violations.map((item) => item.id);
      });
      expect(violations).toEqual([]);
    }
  });

  test("narrow layouts preserve readable OTP cells and scroll the active digit into view", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/input-otp");
    const input = page.getByRole("textbox", { name: "Eight digits", exact: true });
    const root = input.locator("xpath=../..");
    const slots = root.locator("[data-kx-otp-slot]");
    await expect(slots).toHaveCount(8);
    expect((await slots.first().boundingBox())!.width).toBeGreaterThanOrEqual(24);
    await input.focus();
    await input.fill("12345678");
    await expect(input).toHaveValue("12345678");
    await expect(root.locator("[data-active]")).toHaveCount(1);
    await expect
      .poll(async () =>
        root.evaluate((el) => {
          const active = el.querySelector("[data-active]")!.getBoundingClientRect();
          const outer = el.getBoundingClientRect();
          return active.left >= outer.left - 1 && active.right <= outer.right + 1;
        }),
      )
      .toBe(true);
  });
});

test.describe("Input.Number", () => {
  test("stepper, keyboard, bounds, parsed values and locale-aware formatting", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Input.Number", exact: true }).click();
    const input = page.getByRole("textbox", { name: "Number", exact: true });
    const group = wrapper(input);
    await expect(input).toHaveValue("");
    await expect(group).toHaveCSS("height", "38px");
    const inc = group.getByRole("button", { name: "Increase value" });
    const dec = group.getByRole("button", { name: "Decrease value" });
    await input.fill("4");
    await inc.click();
    await expect(input).toHaveValue("5");
    await dec.click();
    await expect(input).toHaveValue("4");
    await input.press("ArrowUp");
    await expect(input).toHaveValue("5");
    const minimum = page.getByRole("textbox", { name: "Minimum only", exact: true });
    const maximum = page.getByRole("textbox", { name: "Maximum only", exact: true });
    await minimum.fill("2");
    await minimum.blur();
    await expect(minimum).toHaveValue("5");
    await maximum.fill("12");
    await maximum.blur();
    await expect(maximum).toHaveValue("10");
    const bounded = page.getByRole("textbox", { name: "Bounded", exact: true });
    await bounded.fill("12");
    await bounded.blur();
    await expect(bounded).toHaveValue("10");
    await expect(wrapper(bounded).getByRole("button", { name: "Increase value" })).toBeDisabled();
    const decimal = page.getByRole("textbox", { name: "Two decimals", exact: true });
    await expect(decimal).toHaveValue("12.50");
    await wrapper(decimal).getByRole("button", { name: "Increase value" }).click();
    await expect(decimal).toHaveValue("12.51");
    await expect(page.getByRole("textbox", { name: "Currency USD", exact: true })).toHaveValue(
      "$1,234.50",
    );
    await expect(page.getByRole("textbox", { name: "German number", exact: true })).toHaveValue(
      "1.234,5",
    );
    const controlled = page.getByRole("textbox", { name: "Controlled number", exact: true });
    await controlled.fill("7.25");
    await controlled.blur();
    await expect(page.getByRole("status").filter({ hasText: "Value: 7.25" })).toContainText(
      "Committed: 7.25",
    );
    await controlled.fill("");
    await controlled.blur();
    await expect(page.getByRole("status").filter({ hasText: "Value: empty" })).toContainText(
      "Committed: empty",
    );
  });

  test("split controls, responsive sizing and light/dark accessible states", async ({ page }) => {
    await page.goto("/input-number");
    const split = page.getByRole("textbox", { name: "Split controls", exact: true });
    const group = wrapper(split);
    const dec = group.getByRole("button", { name: "Decrease value" });
    const inc = group.getByRole("button", { name: "Increase value" });
    const start = page.getByRole("textbox", { name: "Start controls", exact: true });
    const end = page.getByRole("textbox", { name: "End controls", exact: true });
    const rtl = page.getByRole("textbox", { name: "RTL start controls", exact: true });
    for (const [field, left] of [
      [start, true],
      [end, false],
      [rtl, false],
    ] as const) {
      const fieldBox = (await field.boundingBox())!;
      const controls = wrapper(field).getByRole("button");
      for (const control of await controls.all()) {
        const controlBox = (await control.boundingBox())!;
        expect(
          left
            ? controlBox.x + controlBox.width <= fieldBox.x
            : controlBox.x >= fieldBox.x + fieldBox.width,
        ).toBe(true);
      }
    }

    await expect(split).toHaveCSS("text-align", "center");
    const a = (await dec.boundingBox())!,
      b = (await split.boundingBox())!,
      c = (await inc.boundingBox())!;
    expect(a.x + a.width).toBeLessThan(b.x);
    expect(b.x + b.width).toBeLessThan(c.x);
    expect(a.width).toBeGreaterThanOrEqual(24);
    await split.fill("3");
    await inc.click();
    await expect(split).toHaveValue("4");
    await dec.click();
    await expect(split).toHaveValue("3");
    await expect(
      wrapper(page.getByRole("textbox", { name: "No controls", exact: true })).getByRole("button"),
    ).toHaveCount(0);
    const full = page.getByRole("textbox", { name: "Full width", exact: true });
    await full.locator("xpath=../../..").evaluate((el) => {
      (el as HTMLElement).style.width = "160px";
    });
    const fullRoot = full.locator("xpath=../..");
    expect((await fullRoot.boundingBox())!.width).toBeLessThanOrEqual(161);
    expect((await full.boundingBox())!.width).toBeGreaterThan(20);
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["light", "dark"]) {
      if (theme === "dark")
        await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
      await expect(split).toHaveAccessibleName("Split controls");
      await expect(inc).toHaveAccessibleName("Increase value");
      await expect(page.getByRole("textbox", { name: "Disabled", exact: true })).toBeDisabled();
      await expect(page.getByRole("textbox", { name: "Read only", exact: true })).toHaveAttribute(
        "readonly",
      );
      const violations = await page.evaluate(async () => {
        const axeGlobal = (window as unknown as { axe: typeof axe }).axe;
        const result = await axeGlobal.run("[data-kx-input-number-section]", {
          runOnly: {
            type: "rule",
            values: [
              "label",
              "button-name",
              "aria-valid-attr",
              "aria-valid-attr-value",
              "color-contrast",
            ],
          },
        });
        return result.violations.map((item) => ({
          id: item.id,
          targets: item.nodes.map((n) => n.target),
        }));
      });
      expect(violations).toEqual([]);
    }
  });

  test("Number playground starts with defaults, resets and emits selected split prop only", async ({
    page,
  }) => {
    await page.goto("/input-number");
    const playground = page.locator("[data-kx-inputnumber-playground]");
    const preview = playground.getByTestId("input-number-playground-preview");
    await expect(preview).toHaveValue("");
    await preview.fill("42");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(preview).toHaveValue("");
    await playground.getByRole("button", { name: "Show Code", exact: true }).click();
    await expect(playground.locator("pre")).toContainText("Input.Number");
    await expect(playground.locator("pre")).not.toContainText("controlsPosition=");
    await playground.getByLabel("controlsPosition", { exact: true }).selectOption("split");
    await expect(playground.locator("pre")).toContainText('controlsPosition="split"');
    await playground.getByRole("button", { name: "Number", exact: true }).click();
    await playground.getByLabel("min", { exact: true }).fill("-10");
    await expect(playground.locator("pre")).toContainText("min={-10}");
    await playground.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(playground.locator("pre")).not.toContainText("min=");
  });
});
