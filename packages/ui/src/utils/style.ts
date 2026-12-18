import type { Breakpoint, ResponsiveValue } from "../types/common";

const BREAKPOINTS: Breakpoint[] = ["xs", "sm", "md", "lg", "xl"];

export function isResponsive<T>(val: ResponsiveValue<T> | undefined): val is Partial<Record<Breakpoint, T>> {
  return typeof val === "object" && val !== null;
}

export function resolveGapCss(val: number | string): string {
  return typeof val === "number" ? `var(--kx-space-${val})` : val;
}

export function buildGapVars(
  gap: ResponsiveValue<number | string> | undefined,
): Record<string, string | undefined> {
  if (!isResponsive(gap)) return {};
  const vars: Record<string, string | undefined> = {};
  for (const bp of BREAKPOINTS) {
    const v = gap[bp];
    if (v !== undefined) {
      vars[`--kx-gap-${bp}`] = resolveGapCss(v);
    }
  }
  return vars;
}

export function omitUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined),
  ) as Partial<T>;
}
