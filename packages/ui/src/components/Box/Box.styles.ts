import clsx from "clsx";
import type { CSSProperties } from "react";
import type { Breakpoint } from "../../types/common";
import { forEachResponsiveValue, isResponsive, resolveSpacingCss } from "../../utils/style";
import type { BoxDisplay, BoxMaxSizeValue, BoxProps, BoxSizeValue } from "./Box.types";
import styles from "./Box.module.css";

const SPACE_KEYS = [
  "p",
  "px",
  "py",
  "pt",
  "pr",
  "pb",
  "pl",
  "ps",
  "pe",
  "m",
  "mx",
  "my",
  "mt",
  "mr",
  "mb",
  "ml",
  "ms",
  "me",
] as const;

const LAYOUT_KEYS = ["display", "w", "h", "minW", "maxW", "minH", "maxH"] as const;
const NAMED_SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

function addResponsiveClasses<T>(
  key: string,
  value: Partial<Record<Breakpoint, T>>,
  resolve: (value: T) => string | undefined,
  classes: string[],
  vars: Record<string, string>,
) {
  forEachResponsiveValue(value, (bp, item) => {
    const resolved = resolve(item);
    if (resolved === undefined) return;
    classes.push(styles[`${key}-responsive-${bp}`]);
    vars[`--kx-${key}-${bp}`] = resolved;
  });
}

function resolveLayoutValue(
  key: (typeof LAYOUT_KEYS)[number],
  value: BoxDisplay | BoxSizeValue | BoxMaxSizeValue,
) {
  if (key === "display") return String(value);
  if (typeof value === "number") return value <= 10 ? `var(--kx-size-${value})` : `${value}px`;
  if (value === "full") return "100%";
  if (value === "screen") return key.toLowerCase().endsWith("h") ? "100vh" : "100vw";
  if (value === "auto" || value === "none") return value;
  if (NAMED_SIZES.some((size) => size === value)) return `var(--kx-breakpoint-${value})`;
  return undefined;
}

export function resolveBoxStyles(rawProps: BoxProps<"div">) {
  const {
    p,
    px,
    py,
    pt,
    pr,
    pb,
    pl,
    ps,
    pe,
    m,
    mx,
    my,
    mt,
    mr,
    mb,
    ml,
    ms,
    me,
    bg,
    color,
    radius,
    shadow,
    border,
    borderTop,
    borderRight,
    borderBottom,
    borderLeft,
    borderStart,
    borderEnd,
    borderColor,
    borderStyle,
    borderWidth,
    position,
    top,
    right,
    bottom,
    left,
    inset,
    zIndex,
    display,
    overflow,
    overflowX,
    overflowY,
    w,
    h,
    minW,
    maxW,
    minH,
    maxH,
    cursor,
    textAlign,
    visuallyHidden,
    className,
    style,
    ...props
  } = rawProps;

  const spaceEntries = { p, px, py, pt, pr, pb, pl, ps, pe, m, mx, my, mt, mr, mb, ml, ms, me };
  const spaceClasses: string[] = [];
  let respVars: Record<string, string> | undefined;

  for (const key of SPACE_KEYS) {
    const val = spaceEntries[key];
    if (val === undefined) continue;
    if (isResponsive(val)) {
      respVars ??= {};
      addResponsiveClasses(key, val, resolveSpacingCss, spaceClasses, respVars);
    } else {
      spaceClasses.push(styles[`${key}-${val}`]);
    }
  }

  const layoutEntries = { display, w, h, minW, maxW, minH, maxH };
  const layoutClasses: string[] = [];
  for (const key of LAYOUT_KEYS) {
    const value = layoutEntries[key];
    if (value === undefined) continue;
    if (isResponsive(value)) {
      respVars ??= {};
      addResponsiveClasses<BoxDisplay | BoxSizeValue | BoxMaxSizeValue>(
        key,
        value,
        (v) => resolveLayoutValue(key, v),
        layoutClasses,
        respVars,
      );
    } else {
      layoutClasses.push(styles[`${key}-${value}`]);
    }
  }

  const classes = clsx(
    bg && styles[`bg-${bg}`],
    color && styles[`color-${color}`],
    radius && styles[`radius-${radius}`],
    shadow && styles[`shadow-${shadow}`],
    overflow && styles[`overflow-${overflow}`],
    overflowX && styles[`overflowX-${overflowX}`],
    overflowY && styles[`overflowY-${overflowY}`],
    border && styles.border,
    borderTop && styles.borderTop,
    borderRight && styles.borderRight,
    borderBottom && styles.borderBottom,
    borderLeft && styles.borderLeft,
    borderStart && styles.borderStart,
    borderEnd && styles.borderEnd,
    borderColor && styles[`borderColor-${borderColor}`],
    borderStyle && styles[`borderStyle-${borderStyle}`],
    borderWidth && styles[`borderWidth-${borderWidth}`],
    position && styles[`position-${position}`],
    top !== undefined && styles[`top-${top}`],
    right !== undefined && styles[`right-${right}`],
    bottom !== undefined && styles[`bottom-${bottom}`],
    left !== undefined && styles[`left-${left}`],
    inset !== undefined && styles[`inset-${inset}`],
    zIndex !== undefined && styles[`z-${zIndex}`],
    cursor && styles[`cursor-${cursor}`],
    textAlign && styles[`textAlign-${textAlign}`],
    visuallyHidden && styles.visuallyHidden,
    spaceClasses,
    layoutClasses,
    className,
  );

  const computedStyle: CSSProperties | undefined = respVars
    ? style
      ? { ...respVars, ...style }
      : respVars
    : style;

  return { elementProps: props, className: classes || undefined, style: computedStyle };
}
