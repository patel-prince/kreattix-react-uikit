import clsx from "clsx";
import type { CSSProperties } from "react";
import type { ResponsiveValue } from "../../types/common";
import {
  addResponsiveStyle,
  forEachResponsiveValue,
  isResponsive,
  type ResponsiveStyleState,
} from "../../utils/style";
import type { TextOwnProps, TextSize, TextWeight, TextLineHeight, TextLetterSpacing } from "./Text";
import styles from "./Text.module.css";

const SIZES: Record<TextSize, string> = {
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
};
const WEIGHTS: Record<TextWeight, string> = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
};
const LINE_HEIGHTS: Record<TextLineHeight, string> = {
  tight: "1.25",
  normal: "1.5",
  relaxed: "1.75",
};
const LETTER_SPACINGS: Record<TextLetterSpacing, string> = {
  tight: "-0.025em",
  normal: "0em",
  wide: "0.05em",
};

function add<T>(
  state: ResponsiveStyleState,
  key: string,
  value: ResponsiveValue<T> | undefined,
  resolve: (value: T) => string | undefined,
) {
  addResponsiveStyle(state, styles, "text", key, value, resolve);
}

export function resolveTextStyles(
  {
    size,
    weight,
    align,
    family,
    transform,
    lineHeight,
    letterSpacing,
    italic,
    underline,
    strikethrough,
    truncate,
    lineClamp,
  }: TextOwnProps,
  className?: string,
  style?: CSSProperties,
) {
  const state: ResponsiveStyleState = { classes: [styles.text], vars: {} };
  if (isResponsive(size) && size.xs === undefined) state.classes.push(styles["size-md"]);
  add(
    state,
    "size",
    size,
    (value) => SIZES[value] && "calc(" + SIZES[value] + " * var(--kx-scale, 1))",
  );
  add(state, "weight", weight, (value) => WEIGHTS[value]);
  add(state, "align", align, String);
  add(state, "family", family, (value) => "var(--kx-font-" + value + ")");
  add(state, "transform", transform, String);
  add(state, "lineHeight", lineHeight, (value) => LINE_HEIGHTS[value]);
  add(state, "letterSpacing", letterSpacing, (value) => LETTER_SPACINGS[value]);
  if (
    truncate &&
    (lineClamp === undefined || (isResponsive(lineClamp) && lineClamp.xs === undefined))
  )
    state.classes.push(styles.truncate);
  if (isResponsive(lineClamp)) {
    add(state, "clamp", lineClamp, String);
    forEachResponsiveValue(lineClamp, (bp, value) => {
      state.vars["--kx-text-clamp-display-" + bp] = value === "none" ? "block" : "-webkit-box";
      state.vars["--kx-text-clamp-overflow-" + bp] = value === "none" ? "visible" : "hidden";
    });
  } else if (lineClamp !== undefined) {
    state.classes.push(styles["clamp-" + lineClamp]);
    if (lineClamp !== "none") state.classes.push(styles.lineClamp);
  }
  return {
    className: clsx(
      state.classes,
      italic && styles.italic,
      underline && styles.underline,
      strikethrough && styles.strikethrough,
      className,
    ),
    style:
      Object.keys(state.vars).length || style
        ? ({ ...state.vars, ...style } as CSSProperties)
        : undefined,
  };
}
