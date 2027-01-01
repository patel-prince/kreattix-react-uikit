import { expect, test } from "@playwright/test";
import axe from "axe-core";

test.describe("Form and Field in a real browser", () => {
  test.describe.configure({ timeout: 90000 });
  test("form default button colors and automatic validation in both themes", async ({ page }) => {
    await page.goto("/form");
    const playground = page.locator("[data-kx-form-playground]");
    await expect(playground).toBeVisible();
    const form = playground.locator("form");
    const submit = form.getByRole("button", { name: "Submit", exact: true });
    await expect(submit).toHaveCSS("color", "rgb(255, 255, 255)");
    const email = form.getByRole("textbox", { name: "Email", exact: true });
    await submit.click();
    await expect(form.getByText("Email is required")).toBeVisible();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await email.fill("name@example.com");
    await expect(form.getByText("Email is required")).toHaveCount(0);
    await form.getByRole("combobox", { name: "Role" }).click();
    await page.getByRole("option", { name: "User", exact: true }).click();
    await form.getByRole("switch", { name: "Email notifications" }).click();
    await submit.click();
    await expect(form.getByText(/"notifications": true/)).toBeVisible();
    await form.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(email).toHaveValue("");
    await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await expect(submit).toHaveCSS("color", "rgb(0, 0, 0)");
  });
  test("dynamic row and table limits hide corresponding actions", async ({ page }) => {
    await page.goto("/form");
    const row = page.locator('[data-demo="form-list-row"]');
    await expect(row).toBeVisible();
    const set = (container: typeof row) => ({
      add: container.getByRole("button", { name: "Add contact" }),
      remove: container.getByRole("button", { name: "Remove 1", exact: true }),
      inputs: container.getByRole("textbox"),
    });
    for (const demo of [row, page.locator('[data-demo="form-list-table"]')]) {
      const { add, remove, inputs } = set(demo);
      await expect(inputs).toHaveCount(2);
      await expect(remove).not.toBeVisible();
      if (demo !== row)
        await expect(demo.getByRole("columnheader", { name: "Actions" })).toHaveCount(0);
      for (let n = 0; n < 3; n++) await add.click();
      if (demo !== row)
        await expect(demo.getByRole("columnheader", { name: "Actions" })).toBeVisible();
      await expect(inputs).toHaveCount(8);
      await expect(add).not.toBeVisible();
      for (let n = 0; n < 3; n++) await remove.click();
      await expect(inputs).toHaveCount(2);
      await expect(remove).not.toBeVisible();
      await expect(add).toBeVisible();
      if (demo !== row)
        await expect(demo.getByRole("columnheader", { name: "Actions" })).toHaveCount(0);
    }
  });
  test("reorder and remove preserve actual row values without transferring ripple", async ({
    page,
  }) => {
    await page.goto("/form");
    const row = page.locator('[data-demo="form-list-row"]');
    const name = row.getByRole("textbox", { name: "Name", exact: true });
    const add = row.getByRole("button", { name: "Add contact" });
    for (let n = 0; n < 3; n++) await add.click();
    for (let n = 0; n < 4; n++) await name.nth(n).fill("Contact " + (n + 1));
    await row.getByRole("button", { name: "Move up 2", exact: true }).click();
    await expect(name.nth(0)).toHaveValue("Contact 2");
    await expect(name.nth(1)).toHaveValue("Contact 1");
    await expect(
      row.getByRole("button", { name: "Move up 1", exact: true }).locator('span[class*="ripple"]'),
    ).toHaveCount(0);
    await row.getByRole("button", { name: "Remove 2", exact: true }).click();
    await expect(name).toHaveCount(3);
    await expect(name.nth(0)).toHaveValue("Contact 2");
    await expect(name.nth(1)).toHaveValue("Contact 3");
    await expect(name.nth(2)).toHaveValue("Contact 4");
  });
  test("Field actions align with controls even after errors appear", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/form");
    const row = page.locator('[data-demo="form-list-row"]');
    const name = row.getByRole("textbox", { name: "Name", exact: true });
    const action = row.getByRole("button", { name: "Move up 1", exact: true });
    const check = async () => {
      const input = await name.boundingBox();
      const button = await action.boundingBox();
      expect(input).not.toBeNull();
      expect(button).not.toBeNull();
      // Native input is inside a bordered wrapper; align controls, not its text.
      const wrapper = await name.locator("..").boundingBox();
      expect(Math.abs(wrapper!.y - button!.y)).toBeLessThanOrEqual(1);
    };
    await check();
    await row.getByRole("button", { name: "Save contacts" }).click();
    await expect(row.getByText("Name is required", { exact: true })).toBeVisible();
    await check();
  });
  test("Field accessibility, tooltip keyboard and compound placement", async ({ page }) => {
    await page.goto("/field");
    const playground = page.locator("[data-kx-field-playground]");
    await expect(playground).toBeVisible();
    const input = playground.getByRole("textbox", { name: "Email" });
    await expect(input).toBeVisible();
    const trigger = page.getByRole("button", { name: "Email information" }).first();
    await trigger.hover();
    await expect(page.getByText("Used for account updates.", { exact: true })).toBeVisible();
    await trigger.focus();
    await page.keyboard.press("Escape");
    await expect(page.getByText("Used for account updates.", { exact: true })).not.toBeVisible();
    const findings = await page.evaluate(async (source) => {
      const script = document.createElement("script");
      script.textContent = source;
      document.head.appendChild(script);
      const result = await (window as unknown as { axe: typeof axe }).axe.run(
        "[data-kx-field-playground]",
      );
      return result.violations.map((item) => ({ id: item.id, impact: item.impact }));
    }, axe.source);
    expect(
      findings.filter((item) => item.impact === "critical" || item.impact === "serious"),
    ).toEqual([]);
  });
});
