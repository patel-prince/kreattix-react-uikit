import clsx, { type ClassValue } from "clsx";
import type { CSSProperties } from "react";
import { BREAKPOINTS, type Breakpoint, type ResponsiveValue } from "../types/common";

export function isResponsive<T>(
  val: ResponsiveValue<T> | undefined,
): val is Partial<Record<Breakpoint, T>> {
  return typeof val === "object" && val !== null;
}

/** Resolve spacing tokens consistently across Box, Flex, and Grid. */
export function resolveSpacingCss(val: number | string): string {
  if (val === 0) return "0px";
  return typeof val === "number" ? `var(--kx-space-${val})` : val;
}

/** Resolve the shared size scale for Box dimensions and Flex basis. */
export function resolveSizeCss(
  value: number | string,
  axis: "width" | "height" = "width",
): string | undefined {
  if (typeof value === "number") return value <= 10 ? `var(--kx-size-${value})` : `${value}px`;
  if (value === "full") return "100%";
  if (value === "screen") return axis === "height" ? "100vh" : "100vw";
  if (value === "auto" || value === "none") return value;
  if (["xs", "sm", "md", "lg", "xl", "2xl"].includes(value)) return `var(--kx-breakpoint-${value})`;
  return undefined;
}

/** Visit only explicitly provided responsive values, in mobile-first order. */
export function forEachResponsiveValue<T>(
  value: Partial<Record<Breakpoint, T>>,
  visit: (breakpoint: Breakpoint, value: T) => void,
): void {
  for (const breakpoint of BREAKPOINTS) {
    const item = value[breakpoint];
    if (item !== undefined) visit(breakpoint, item);
  }
}

export type ResponsiveStyleState = { classes: string[]; vars: Record<string, string> };

/** Apply only explicitly provided breakpoint values with instance-local CSS variables. */
export function addResponsiveStyle<T>(
  state: ResponsiveStyleState,
  styles: Record<string, string>,
  namespace: string,
  key: string,
  value: ResponsiveValue<T> | undefined,
  resolve: (value: T) => string | undefined,
  staticKey: (value: T) => string = String,
) {
  const add = (breakpoint: Breakpoint, item: T) => {
    const resolved = resolve(item);
    const className = styles[`${key}-responsive-${breakpoint}`];
    if (resolved === undefined || !className) return;
    state.classes.push(className);
    state.vars[`--kx-${namespace}-${key}-${breakpoint}`] = resolved;
  };
  if (value === undefined) return;
  if (isResponsive(value)) {
    forEachResponsiveValue(value, add);
    return;
  }
  if (resolve(value) === undefined) return;
  const staticClass = styles[`${key}-${staticKey(value)}`];
  if (staticClass) state.classes.push(staticClass);
  else add("xs", value);
}

export function buildGapVars(
  gap: ResponsiveValue<number | string> | undefined,
): Record<string, string | undefined> {
  if (!isResponsive(gap)) return {};
  const vars: Record<string, string | undefined> = {};
  forEachResponsiveValue(gap, (bp, value) => {
    vars[`--kx-gap-${bp}`] = resolveSpacingCss(value);
  });
  return vars;
}

export function omitUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>;
}

export function mergePartProps<Part extends string>(
  part: Part,
  baseClass: string,
  classNames?: Partial<Record<Part, string>>,
  partStyles?: Partial<Record<Part, CSSProperties>>,
  options?: {
    configClassNames?: Partial<Record<Part, string>>;
    configStyles?: Partial<Record<Part, CSSProperties>>;
    extraClass?: ClassValue;
    extraStyle?: CSSProperties | ((state: never) => CSSProperties | undefined);
  },
): { className: string; style: CSSProperties | undefined } {
  const extraStyleObj = typeof options?.extraStyle === "object" ? options.extraStyle : undefined;
  const hasStyle = options?.configStyles?.[part] || partStyles?.[part] || extraStyleObj;

  return {
    className: clsx(
      baseClass,
      options?.configClassNames?.[part],
      classNames?.[part],
      options?.extraClass,
    ),
    style: hasStyle
      ? { ...options?.configStyles?.[part], ...partStyles?.[part], ...extraStyleObj }
      : undefined,
  };
}
