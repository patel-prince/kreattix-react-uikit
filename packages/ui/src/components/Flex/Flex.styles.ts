import clsx from "clsx";
import type { CSSProperties } from "react";
import type { ResponsiveValue } from "../../types/common";
import {
  addResponsiveStyle,
  type ResponsiveStyleState,
  buildGapVars,
  forEachResponsiveValue,
  isResponsive,
  omitUndefined,
  resolveSpacingCss,
  resolveSizeCss,
} from "../../utils/style";
import type { FlexBasis, FlexItemOwnProps, FlexOwnProps, FlexRatio } from "./Flex.types";
import styles from "./Flex.module.css";

type StyleState = ResponsiveStyleState;

const ALIGNMENT_VALUES: Partial<Record<string, string>> = {
  start: "flex-start",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
};
function resolveAlignment(value: string): string {
  return ALIGNMENT_VALUES[value] ?? value;
}

function resolveRatio(value: FlexRatio): string | undefined {
  const number = typeof value === "boolean" ? Number(value) : value;
  return Number.isFinite(number) && number >= 0 ? String(number) : undefined;
}

function resolveBasis(value: FlexBasis): string | undefined {
  if (typeof value === "string" && value.endsWith("%")) {
    const percentage = Number(value.slice(0, -1));
    return Number.isFinite(percentage) && percentage >= 0 ? value : undefined;
  }
  return resolveSizeCss(value);
}

function addStyle<T>(
  state: StyleState,
  key: string,
  value: ResponsiveValue<T> | undefined,
  resolve: (value: T) => string | undefined,
  staticKey: (value: T) => string = String,
) {
  addResponsiveStyle(state, styles, "flex", key, value, resolve, staticKey);
}

function result(state: StyleState, className?: string, style?: CSSProperties) {
  return {
    className: clsx(state.classes, className),
    style:
      Object.keys(state.vars).length > 0 || style
        ? ({ ...state.vars, ...style } as CSSProperties)
        : undefined,
  };
}

export function resolveFlexStyles(
  { direction, align, justify, alignContent, wrap, gap, rowGap, columnGap }: FlexOwnProps,
  className?: string,
  style?: CSSProperties,
) {
  const state: StyleState = { classes: [], vars: {} };
  if (isResponsive(direction)) {
    if (direction.xs === undefined) state.classes.push(styles["direction-row"]);
    forEachResponsiveValue(direction, (breakpoint, value) => {
      state.classes.push(
        styles[breakpoint === "xs" ? `direction-${value}` : `direction-${breakpoint}-${value}`],
      );
    });
  } else {
    state.classes.push(styles[`direction-${direction ?? "row"}`]);
  }
  addStyle(state, "align", align, resolveAlignment);
  addStyle(state, "justify", justify, resolveAlignment);
  addStyle(state, "alignContent", alignContent, resolveAlignment);
  addStyle(state, "wrap", wrap, String);
  if (isResponsive(gap)) {
    state.classes.push(styles["gap-responsive"]);
    Object.assign(state.vars, omitUndefined(buildGapVars(gap)));
  } else if (gap !== undefined) {
    state.classes.push(styles[`gap-${gap}`]);
  }
  addStyle(state, "rowGap", rowGap, resolveSpacingCss);
  addStyle(state, "colGap", columnGap, resolveSpacingCss);
  return result(state, className, style);
}

export function resolveFlexItemStyles(
  { grow, shrink, basis, alignSelf, order }: FlexItemOwnProps,
  className?: string,
  style?: CSSProperties,
) {
  const state: StyleState = { classes: [], vars: {} };
  const ratioKey = (value: FlexRatio) => String(typeof value === "boolean" ? Number(value) : value);
  addStyle(state, "grow", grow, resolveRatio, ratioKey);
  addStyle(state, "shrink", shrink, resolveRatio, ratioKey);
  addStyle(state, "basis", basis, resolveBasis);
  addStyle(state, "alignSelf", alignSelf, resolveAlignment);
  const itemStyle = order !== undefined && Number.isInteger(order) ? { order, ...style } : style;
  return result(state, className, itemStyle);
}
