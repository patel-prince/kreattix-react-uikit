import clsx, { type ClassValue } from "clsx";
import type { CSSProperties } from "react";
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
  const hasStyle =
    options?.configStyles?.[part] || partStyles?.[part] || extraStyleObj;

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
