import { describe, expect, it } from "vitest";
import { buildGapVars, forEachResponsiveValue, resolveSpacingCss } from "./style";

describe("shared responsive spacing", () => {
  it("resolves spacing tokens, zero and auto without an undefined CSS variable", () => {
    expect(resolveSpacingCss(0)).toBe("0px");
    expect(resolveSpacingCss(4)).toBe("var(--kx-space-4)");
    expect(resolveSpacingCss("auto")).toBe("auto");
  });

  it("visits only provided responsive values in mobile-first order", () => {
    const entries: Array<[string, number]> = [];
    forEachResponsiveValue({ xl: 4, xs: 0, md: 2 }, (bp, value) => entries.push([bp, value]));
    expect(entries).toEqual([
      ["xs", 0],
      ["md", 2],
      ["xl", 4],
    ]);
  });

  it("builds responsive gaps using the same resolver as Box", () => {
    expect(buildGapVars({ xs: 0, md: 4 })).toEqual({
      "--kx-gap-xs": "0px",
      "--kx-gap-md": "var(--kx-space-4)",
    });
    expect(buildGapVars(4)).toEqual({});
  });
});
