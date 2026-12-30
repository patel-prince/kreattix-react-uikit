import { expect, test } from "@playwright/test";
import axe from "axe-core";
import { iconCatalog } from "../packages/icons/src/catalog";
import { semanticIconOrder } from "../apps/docs/src/iconSemanticOrder";
const conceptCount = iconCatalog.length;
const variantCount = iconCatalog.reduce((count, item) => count + item.variants.length, 0);
import { waitForVisualSettled } from "./settle-visuals";

test("catalog route, filters, named exports and preview props", async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.getByRole("banner").getByRole("button", { name: "Icons", exact: true }).click();
  await expect(page).toHaveURL(/\/icons$/);
  const main = page.locator("[data-kx-icons-catalog]");
  await expect(main.getByRole("heading", { name: "Icons", exact: true })).toBeVisible();
  await expect(page.getByRole("navigation")).toHaveCount(0);
  await expect(main.locator("[data-icon-export]")).toHaveCount(conceptCount);
  const groupIds = [...new Set(iconCatalog.map((item) => item.category))].sort();
  await expect(main.locator("[data-icon-category]")).toHaveCount(groupIds.length);
  expect(
    await main
      .locator("[data-icon-category]")
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-icon-category"))),
  ).toEqual(groupIds);
  expect(Object.keys(semanticIconOrder).sort()).toEqual(groupIds);
  for (const category of groupIds) {
    const catalogNames = iconCatalog.filter((item) => item.category === category).map((item) => item.name);
    const names = semanticIconOrder[category];
    expect([...names].sort()).toEqual([...catalogNames].sort());
    const group = main.locator('[data-icon-category="' + category + '"]');
    expect(
      await group
        .locator("[data-icon-export]")
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-icon-export"))),
    ).toEqual(names);
  }
  const actions = semanticIconOrder.actions;
  expect(actions.slice(actions.indexOf("Cut"), actions.indexOf("Cut") + 3)).toEqual(["Cut", "Copy", "Paste"]);
  expect(actions.slice(actions.indexOf("Undo"), actions.indexOf("Undo") + 2)).toEqual(["Undo", "Redo"]);
  const firstRow = await main.locator("[data-icon-export]").evaluateAll((cards) => {
    const top = cards[0].getBoundingClientRect().top;
    return cards.filter((card) => Math.abs(card.getBoundingClientRect().top - top) < 1).length;
  });
  expect(firstRow).toBeGreaterThanOrEqual(7);
  const searchBox = main.getByRole("searchbox", { name: "Search icons" });
  await searchBox.fill("add");
  await expect(main.locator("[data-icon-category]")).toHaveCount(3);
  await expect(main.locator('[data-icon-category="communication"] [data-icon-export="AtSign"]')).toBeVisible();
  await expect(
    main.locator('[data-icon-category="actions"] [data-icon-export="Plus"]'),
  ).toBeVisible();
  await expect(main.locator('[data-icon-category="files"] [data-icon-export="FolderPlus"]')).toBeVisible();
  await expect(main.locator('[data-icon-category="files"] [data-icon-export="FilePlus"]')).toBeVisible();
  await searchBox.fill("zzzz-no-match");
  await expect(main.locator("[data-icon-category]")).toHaveCount(0);
  await searchBox.clear();
  const otherCard = main.locator('[data-icon-export="Mail"]');
  await expect(otherCard).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(otherCard.locator("svg")).toHaveAttribute("stroke-width", "1.5");
  await expect(main.getByTestId("icon-jsx")).not.toContainText("strokeWidth=");
  await expect(otherCard.getByText("Mail", { exact: true })).toHaveCSS("font-weight", "400");
  const iconGap = await otherCard.evaluate((card) => {
    const icon = card.querySelector("svg")!.getBoundingClientRect();
    const name = card.querySelector("span:nth-child(2)")!.getBoundingClientRect();
    return Math.round(name.top - icon.bottom);
  });
  expect(iconGap).toBe(8);
  await expect(otherCard).toHaveCSS("padding-top", "16px");
  await expect(otherCard).toHaveCSS("padding-bottom", "16px");
  await main.getByRole("slider", { name: /Size/ }).focus();
  await main.getByRole("slider", { name: /Size/ }).press("End");
  await expect(otherCard.locator("svg")).toHaveAttribute("width", "64");
  expect(
    await otherCard.evaluate((card) => {
      const icon = card.querySelector("svg")!.getBoundingClientRect();
      const name = card.querySelector("span:nth-child(2)")!.getBoundingClientRect();
      return Math.round(name.top - icon.bottom);
    }),
  ).toBe(8);
  await main.getByRole("button", { name: "Reset", exact: true }).click();
  await main.getByRole("searchbox", { name: "Search icons" }).fill("mail");
  await expect(main.locator("[data-icon-export]")).toHaveCount(4);
  expect(
    await main.locator("[data-icon-export]").evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("data-icon-export")),
    ),
  ).toEqual(["Mail", "MailOpen", "MailUnread", "Voicemail"]);
  await expect(main.locator("[data-icon-category]")).toHaveCount(1);
  await expect(main.locator('[data-icon-category="communication"]')).toBeVisible();
  await expect(main.getByLabel("Style", { exact: true })).toHaveValue("outline");
  await expect(main.getByLabel("Geometry", { exact: true })).toHaveValue("rounded");
  const variants = main.getByRole("group", { name: "Concept variants" });
  await expect(variants.getByRole("button")).toHaveCount(6);
  const variantLayout = await variants.getByRole("button").evaluateAll((buttons) => {
    const rects = buttons.map((button) => button.getBoundingClientRect());
    const group = buttons[0].parentElement!.getBoundingClientRect();
    return {
      equal: rects.every((rect) => Math.abs(rect.width - rects[0].width) < 1),
      rows: new Set(rects.map((rect) => Math.round(rect.top))).size,
      fillsWidth:
        Math.abs(rects[0].left - group.left) < 1 && Math.abs(rects[1].right - group.right) < 1,
    };
  });
  expect(variantLayout).toEqual({ equal: true, rows: 6, fillsWidth: true });
  await variants.getByRole("button", { name: "MailFilledSharp", exact: true }).click();
  await expect(main.getByTestId("icon-jsx")).toContainText("MailFilledSharp");
  await expect(main.locator('[data-icon-export="Mail"]')).toHaveAttribute("aria-pressed", "true");
  await expect(main.getByRole("searchbox")).toHaveValue("mail");
  await expect(main.getByLabel("Style", { exact: true })).toHaveValue("outline");
  await expect(main.getByLabel("Geometry", { exact: true })).toHaveValue("rounded");
  await main.getByLabel("Style", { exact: true }).selectOption("duotone");
  await main.getByLabel("Geometry", { exact: true }).selectOption("sharp");
  const card = main.locator('[data-icon-export="MailDuotoneSharp"]');
  await expect(card).toBeVisible();
  await expect(main.locator("[data-icon-export]")).toHaveCount(4);
  expect(
    await main.locator("[data-icon-export]").evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("data-icon-export")),
    ),
  ).toEqual([
    "MailDuotoneSharp",
    "MailOpenDuotoneSharp",
    "MailUnreadDuotoneSharp",
    "VoicemailDuotoneSharp",
  ]);
  await main.getByLabel("Stroke width", { exact: true }).selectOption("3");
  await main.getByLabel("Color", { exact: true }).selectOption("danger");
  const svg = card.locator("svg");
  await expect(svg).toHaveAttribute("stroke-width", "3");
  const paint = await svg.locator('[fill-opacity="0.16"]').evaluate((el) => {
    const css = getComputedStyle(el);
    return { fill: css.fill, stroke: css.stroke, opacity: css.fillOpacity };
  });
  expect(paint.fill).toBe(paint.stroke);
  expect(Number(paint.opacity)).toBeCloseTo(0.16);
  await expect(main.getByTestId("icon-jsx")).toContainText("MailDuotoneSharp");
  await expect(main.getByTestId("icon-jsx")).toContainText("strokeWidth={3}");
  await main.getByRole("slider", { name: /Size/ }).focus();
  await main.getByRole("slider", { name: /Size/ }).press("ArrowRight");
  await expect(svg).toHaveAttribute("width", "25");
  await main.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(main.locator("[data-icon-export]")).toHaveCount(conceptCount);
  await page.reload();
  await expect(main.locator("[data-icon-export]")).toHaveCount(conceptCount);
  await page
    .getByRole("banner")
    .getByRole("button", { name: "Icon Guidelines", exact: true })
    .click();
  await expect(page).toHaveURL(/\/icon-guidelines$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/icons$/);
  await expect(main.locator("[data-icon-export]")).toHaveCount(conceptCount);
});

test("all registered icons obey painted safe bounds and supported stroke widths", async ({
  page,
}) => {
  test.setTimeout(300000);
  await page.goto("/icons");
  await page.getByLabel("Style", { exact: true }).selectOption("all");
  await page.getByLabel("Geometry", { exact: true }).selectOption("all");
  const cards = page.locator("[data-icon-export]");
  await expect(cards).toHaveCount(variantCount);
  const failures = await cards.evaluateAll(async (nodes) => {
    const errors: string[] = [];
    const canvas = document.createElement("canvas");
    canvas.width = 280;
    canvas.height = 280;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    for (const card of nodes) {
      const source = card.querySelector("svg")!;
      const filled = card.getAttribute("data-icon-paint") === "filled";
      const name = card.getAttribute("data-icon-export")!;
      if (/^(UserPlus|UserMinus|UserCheck|UserX|UserSettings|UserLock|UserSearch|Users|Passkey)(Duotone|Filled)?(Sharp)?$/.test(name)) {
        // The person's head/torso share a local axis; accessories make the overall icon asymmetric.
        const head = source.querySelector("circle");
        const torso = source.querySelector("path");
        const pathData = torso?.getAttribute("d") ?? "";
        const end = pathData.indexOf("Z");
        if (head && torso && end >= 0) {
          const isolated = document.createElementNS("http://www.w3.org/2000/svg", "path");
          isolated.setAttribute("d", pathData.slice(0, end + 1));
          isolated.setAttribute("visibility", "hidden");
          source.appendChild(isolated);
          try {
            const bounds = isolated.getBBox();
            const headX = Number(head.getAttribute("cx"));
            if (!head.hasAttribute("cx") || !Number.isFinite(headX) ||
                !Number.isFinite(bounds.x + bounds.width) ||
                Math.abs(bounds.x + bounds.width / 2 - headX) > 0.1)
              errors.push(name + " head/torso axes do not match");
          } finally {
            isolated.remove();
          }
        } else errors.push(name + " missing avatar geometry");
      }
      if (!filled && /^Timer(Duotone)?(Sharp)?$/.test(name)) {
        const face = source.querySelector("circle");
        const faceX = Number(face?.getAttribute("cx"));
        const faceY = Number(face?.getAttribute("cy"));
        const hand = source.querySelector("path")?.getAttribute("d") ?? "";
        const match = hand.match(/^M\s*([\d.]+)\s+([\d.]+)\s*V\s*([\d.]+)/);
        const pivotX = Number(match?.[1]);
        const pivotY = Number(match?.[3]);
        if (!face?.hasAttribute("cx") || !face.hasAttribute("cy") ||
            ![faceX, faceY, pivotX, pivotY].every(Number.isFinite) ||
            Math.abs(faceX - pivotX) > 0.01 || Math.abs(faceY - pivotY) > 0.01)
          errors.push(name + " hand pivot is not centered on clock face");
      }
      for (const width of filled ? [2] : [1, 1.5, 2, 2.5, 3]) {
        const clone = source.cloneNode(true) as SVGSVGElement;
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        // Expanded viewBox catches overflow instead of masking strokes at canvas edges.
        clone.setAttribute("viewBox", "-2 -2 28 28");
        clone.setAttribute("width", "280");
        clone.setAttribute("height", "280");
        clone.setAttribute("color", "#000000");
        if (!filled) clone.setAttribute("stroke-width", String(width));
        const blob = new Blob([new XMLSerializer().serializeToString(clone)], {
          type: "image/svg+xml",
        });
        const url = URL.createObjectURL(blob);
        try {
          const img = new Image();
          img.src = url;
          await img.decode();
          ctx.clearRect(0, 0, 280, 280);
          ctx.drawImage(img, 0, 0);
          const { data } = ctx.getImageData(0, 0, 280, 280);
          let minX = 280,
            minY = 280,
            maxX = -1,
            maxY = -1;
          for (let y = 0; y < 280; y++)
            for (let x = 0; x < 280; x++)
              if (data[(y * 280 + x) * 4 + 3] >= 16) {
                minX = Math.min(minX, x);
                minY = Math.min(minY, y);
                maxX = Math.max(maxX, x);
                maxY = Math.max(maxY, y);
              }
          const low = width <= 2 ? 39 : 19,
            high = width <= 2 ? 240 : 260;
          if (name.startsWith("Search") && !filled) {
            // At 50% alpha, the Search handle and rim must form one connected shape;
            // the 16% Duotone tint must not mask a disconnected stroke.
            const seen = new Uint8Array(280 * 280);
            let components = 0;
            for (let idx = 0; idx < seen.length; idx++) {
              if (seen[idx] || data[idx * 4 + 3] < 128) continue;
              const stack = [idx];
              seen[idx] = 1;
              let count = 0;
              while (stack.length) {
                const pixel = stack.pop()!;
                count++;
                const x = pixel % 280;
                const y = Math.floor(pixel / 280);
                for (let dy = -1; dy <= 1; dy++) {
                  for (let dx = -1; dx <= 1; dx++) {
                    if (x + dx < 0 || x + dx >= 280 || y + dy < 0 || y + dy >= 280) continue;
                    const next = (y + dy) * 280 + x + dx;
                    if (!seen[next] && data[next * 4 + 3] >= 128) {
                      seen[next] = 1;
                      stack.push(next);
                    }
                  }
                }
              }
              if (count >= 3) components++;
            }
            if (components !== 1) errors.push(name + " disconnected handle at width " + width);
          }
          if (width === 1.5 || filled) {
            // Only explicitly symmetric concepts are tested; optical/asymmetric
            // content is not forced onto a global axis.
            const rotational = /^(Close|Plus|Minus|Refresh|CircleX|CirclePlus|CircleMinus|GridView|Pause|Stop|Code|DollarSign|Strikethrough|Asterisk|Expand|Collapse|Move|Crop|Film|Menu|MoreHorizontal|MoreVertical|ArrowLeftRight|ArrowUpDown|DragHandle|Locate|Globe|Sun|Settings|Discount|Banknote)(Duotone|Filled)?(Sharp)?$/.test(name);
            const verticalAxis = /^(TextColor|TextSize|Underline|CircleInfo|CircleAlert|Mail|TriangleAlert|Lock|Eye|Pin|Bookmark|Home|User|UserCircle|Camera|Mic|Headphones|Monitor|Smartphone|Tablet|Laptop|Wifi|Shield|ShieldAlert|ShieldLock|ShieldX|ScanFace|MapPin|Car|Bus|Train|Plane|Calendar|CalendarPlus|CalendarMinus|CalendarX|Lightbulb|Power|Puzzle|Bug|Plug)(Duotone|Filled)?(Sharp)?$/.test(name);
            const horizontalAxis = /^(ArrowLeft|ArrowRight|ChevronLeft|ChevronRight|Cut|Share|VideoCall|FirstPage|LastPage|Play|SkipNext|SkipPrevious|Volume|VolumeOff|VolumeLow|PlayCircle)(Duotone|Filled)?(Sharp)?$/.test(name);
            if (rotational || verticalAxis || horizontalAxis) {
              const flipX = rotational || verticalAxis;
              const flipY = rotational || horizontalAxis;
              const centerError = Math.max(
                flipX ? Math.abs(minX + maxX - 279) : 0,
                flipY ? Math.abs(minY + maxY - 279) : 0,
              );
              let delta = 0, union = 0;
              for (let y = 0; y < 280; y++) {
                for (let x = 0; x < 280; x++) {
                  const alpha = data[(y * 280 + x) * 4 + 3];
                  const other = data[((flipY ? 279 - y : y) * 280 + (flipX ? 279 - x : x)) * 4 + 3];
                  if (alpha || other) {
                    delta += Math.abs(alpha - other);
                    union++;
                  }
                }
              }
              if (centerError > 2 || delta / union > 12)
                errors.push(name + " intended symmetry or centering mismatch");
            }
          }
          if ((width === 1.5 && !filled && /^(TriangleAlert|Delete|Unpin|BookmarkOff)(Duotone)?(Sharp)?$/.test(name)) || (filled && /^EraserFilled(Sharp)?$/.test(name))) {
            // Measure the air between independent, full-strength painted components.
            // 16% Duotone tint is deliberately excluded and connected strokes stay exempt.
            // At 10px per unit, allow 0.2 units of raster tolerance around authored 1.5/2/3.
            const labels = new Int16Array(280 * 280);
            const components: Array<{ count: number; edge: number[] }> = [];
            for (let i = 0; i < labels.length; i++) {
              if (labels[i] || data[i * 4 + 3] < 128) continue;
              const label = components.length + 1;
              labels[i] = label;
              const stack = [i];
              const edge: number[] = [];
              let count = 0;
              while (stack.length) {
                const point = stack.pop()!;
                const x = point % 280, y = Math.floor(point / 280);
                count++;
                let boundary = false;
                for (let dy = -1; dy <= 1; dy++) {
                  for (let dx = -1; dx <= 1; dx++) {
                    if (!dx && !dy) continue;
                    const nx = x + dx, ny = y + dy;
                    if (nx < 0 || nx >= 280 || ny < 0 || ny >= 280) {
                      boundary = true;
                      continue;
                    }
                    const next = ny * 280 + nx;
                    if (data[next * 4 + 3] < 128) boundary = true;
                    else if (!labels[next]) {
                      labels[next] = label;
                      stack.push(next);
                    }
                  }
                }
                if (boundary) edge.push(point);
              }
              components.push({ count, edge });
            }
            const separate = components.filter((component) => component.count >= 3);
            let minDistanceSquared = Infinity;
            for (let i = 0; i < separate.length; i++) {
              for (let j = i + 1; j < separate.length; j++) {
                for (const a of separate[i].edge) for (const b of separate[j].edge) {
                  const dx = a % 280 - b % 280;
                  const dy = Math.floor(a / 280) - Math.floor(b / 280);
                  const distance = dx * dx + dy * dy;
                  if (distance < minDistanceSquared) minDistanceSquared = distance;
                }
              }
            }
            const nearestGap = (Math.sqrt(minDistanceSquared) - 1) / 10;
            if (nearestGap < 1.3)
              errors.push(name + " compact painted gap below 1.5 units: " + nearestGap.toFixed(2));
            if (filled && separate.length !== 1)
              errors.push(name + " eraser baseline must form an intentional join");
            const targetGap = /^Delete(Duotone)?(Sharp)?$/.test(name) ? 2 : filled ? null : 1.5;
            if (targetGap !== null && Math.abs(nearestGap - targetGap) > 0.2)
              errors.push(name + " painted gap " + nearestGap.toFixed(2) + " expected " + targetGap);
          }
          if (width === 1.5 || filled) {
            // Canonical circle, horizontal and vertical centerlines retain their exact default painted sizes.
            const keyline = name.startsWith("Circle")
              ? [42, 42, 237, 237]
              : /^Mail(Duotone|Filled)?(Sharp)?$/.test(name)
                ? [42, 62, 237, 217]
                : name.startsWith("Document")
                  ? [62, 42, 217, 237]
                  : null;
            if (
              keyline &&
              [minX, minY, maxX, maxY].some((value, i) => Math.abs(value - keyline[i]) > 1)
            )
              errors.push(
                name + " default keyline mismatch: " + [minX, minY, maxX, maxY].join(","),
              );
          }
          if (maxX < 0 || minX < low || minY < low || maxX > high || maxY > high)
            errors.push(
              name +
                " width " +
                width +
                " painted " +
                [minX, minY, maxX, maxY].join(",") +
                " expected " +
                low +
                ".." +
                high,
            );
        } finally {
          URL.revokeObjectURL(url);
        }
      }
    }
    return errors;
  });
  expect(failures).toEqual([]);
});

test("catalog is accessible in both themes and fits mobile viewport", async ({ page }) => {
  await page.goto("/icons");
  await page.addScriptTag({ content: axe.source });
  for (const theme of ["light", "dark"]) {
    if (theme === "dark")
      await page.getByRole("button", { name: "Dark Mode", exact: true }).click();
    await waitForVisualSettled(page, "[data-kx-icons-catalog]");
    const violations = await page.evaluate(async () => {
      const result = await (window as unknown as { axe: typeof axe }).axe.run(
        document.querySelector("[data-kx-icons-catalog]")!,
      );
      return result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
    });
    expect(violations).toEqual([]);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
