import clsx from "clsx";
import type { CSSProperties } from "react";
import {
  addResponsiveStyle,
  buildGapVars,
  isResponsive,
  omitUndefined,
  resolveSpacingCss,
  type ResponsiveStyleState,
} from "../../utils/style";
import { BREAKPOINTS, type Breakpoint, type ResponsiveValue } from "../../types/common";
import type {
  GridColumns,
  GridColSpan,
  GridFlow,
  GridLine,
  GridContentAlign,
  GridItemOwnProps,
  GridOwnProps,
} from "./Grid.types";
import styles from "./Grid.module.css";

function addStyle<T>(
  state: ResponsiveStyleState,
  key: string,
  value: ResponsiveValue<T> | undefined,
  resolve: (value: T) => string | undefined,
) {
  addResponsiveStyle(state, styles, "grid", key, value, resolve);
}
function addDynamicStyle<T>(
  state: ResponsiveStyleState,
  key: string,
  value: ResponsiveValue<T> | undefined,
  resolve: (value: T) => string | undefined,
) {
  if (value === undefined) return;
  addStyle(state, key, isResponsive(value) ? value : { xs: value }, resolve);
}
function resolveTrack(value: GridColumns): string {
  return value === "none" ? "none" : `repeat(${value}, minmax(0, 1fr))`;
}
function resolveFlow(value: GridFlow): string {
  if (value === "col") return "column";
  if (value === "col-dense") return "column dense";
  if (value === "row-dense") return "row dense";
  return value;
}
function resolveSpan(value: GridColSpan): string {
  return value === "full" ? "1 / -1" : `span ${value} / span ${value}`;
}
function resolveContent(value: GridContentAlign): string {
  return value === "between" || value === "around" || value === "evenly" ? "space-" + value : value;
}
function valueAt<T>(value: ResponsiveValue<T> | undefined, bp: Breakpoint): T | undefined {
  return isResponsive(value) ? value[bp] : bp === "xs" ? value : undefined;
}
// A custom template wins at the same breakpoint; a later count or template replaces it.
function addTracks(
  state: ResponsiveStyleState,
  key: string,
  count: ResponsiveValue<GridColumns> | undefined,
  template: ResponsiveValue<string> | undefined,
) {
  if (template === undefined) {
    if (key === "cols" && isResponsive(count) && count.xs === undefined)
      state.classes.push(styles["cols-1"]);
    addStyle(state, key, count ?? (key === "cols" ? 1 : undefined), resolveTrack);
    return;
  }
  const values: Partial<Record<Breakpoint, string>> = {};
  for (const bp of BREAKPOINTS) {
    const custom = valueAt(template, bp);
    const numeric = valueAt(count, bp);
    if (custom !== undefined && custom.trim()) values[bp] = custom;
    else if (numeric !== undefined) values[bp] = resolveTrack(numeric);
    else if (key === "cols" && bp === "xs") values[bp] = resolveTrack(1);
  }
  addStyle(state, key, values, String);
}
function validLine(value: GridLine | undefined): GridLine | undefined {
  return value === "auto" || (typeof value === "number" && Number.isInteger(value) && value !== 0)
    ? value
    : undefined;
}
function resolvePlacement(
  span: GridColSpan | undefined,
  start: GridLine | undefined,
  end: GridLine | undefined,
): string {
  if (start !== undefined && end !== undefined) return start + " / " + end;
  if (start !== undefined)
    return start + " / " + (span === "full" ? "-1" : span === undefined ? "auto" : "span " + span);
  if (end !== undefined)
    return (span === "full" ? "1" : span === undefined ? "auto" : "span " + span) + " / " + end;
  return span === undefined ? "auto / auto" : resolveSpan(span);
}
function addPlacement(
  state: ResponsiveStyleState,
  key: string,
  span: ResponsiveValue<GridColSpan> | undefined,
  start: ResponsiveValue<GridLine> | undefined,
  end: ResponsiveValue<GridLine> | undefined,
) {
  if (start === undefined && end === undefined) {
    addStyle(state, key, span, resolveSpan);
    return;
  }
  const values: Partial<Record<Breakpoint, string>> = {};
  let currentSpan: GridColSpan | undefined;
  let currentStart: GridLine | undefined;
  let currentEnd: GridLine | undefined;
  for (const bp of BREAKPOINTS) {
    const nextSpan = valueAt(span, bp);
    const nextStart = validLine(valueAt(start, bp));
    const nextEnd = validLine(valueAt(end, bp));
    if (nextSpan === undefined && nextStart === undefined && nextEnd === undefined) continue;
    currentSpan = nextSpan ?? currentSpan;
    currentStart = nextStart ?? currentStart;
    currentEnd = nextEnd ?? currentEnd;
    values[bp] = resolvePlacement(currentSpan, currentStart, currentEnd);
  }
  addStyle(state, key, values, String);
}
function mergeStyles(state: ResponsiveStyleState, className?: string, style?: CSSProperties) {
  return {
    className: clsx(state.classes, className),
    style:
      Object.keys(state.vars).length || style
        ? ({ ...state.vars, ...style } as CSSProperties)
        : undefined,
  };
}
export function resolveGridStyles(
  {
    columns,
    rows,
    flow,
    align,
    justify,
    alignContent,
    justifyContent,
    templateColumns,
    templateRows,
    autoRows,
    autoColumns,
    gap,
    rowGap,
    columnGap,
  }: GridOwnProps,
  className?: string,
  style?: CSSProperties,
) {
  const state: ResponsiveStyleState = { classes: [], vars: {} };
  addTracks(state, "cols", columns, templateColumns);
  addTracks(state, "rows", rows, templateRows);
  addStyle(state, "flow", flow, resolveFlow);
  addStyle(state, "align", align, String);
  addStyle(state, "justify", justify, String);
  addDynamicStyle(state, "alignContent", alignContent, resolveContent);
  addDynamicStyle(state, "justifyContent", justifyContent, resolveContent);
  addDynamicStyle(state, "autoRows", autoRows, String);
  addDynamicStyle(state, "autoColumns", autoColumns, String);
  if (isResponsive(gap)) {
    state.classes.push(styles["gap-responsive"]);
    Object.assign(state.vars, omitUndefined(buildGapVars(gap)));
  } else if (gap !== undefined) state.classes.push(styles[`gap-${gap}`]);
  addStyle(state, "rowGap", rowGap, resolveSpacingCss);
  addStyle(state, "colGap", columnGap, resolveSpacingCss);
  return mergeStyles(state, className, style);
}
export function resolveGridItemStyles(
  {
    colSpan,
    rowSpan,
    colStart,
    colEnd,
    rowStart,
    rowEnd,
    alignSelf,
    justifySelf,
  }: GridItemOwnProps,
  className?: string,
  style?: CSSProperties,
) {
  const state: ResponsiveStyleState = { classes: [], vars: {} };
  addPlacement(state, "colSpan", colSpan, colStart, colEnd);
  addPlacement(state, "rowSpan", rowSpan, rowStart, rowEnd);
  addDynamicStyle(state, "alignSelf", alignSelf, String);
  addDynamicStyle(state, "justifySelf", justifySelf, String);
  return mergeStyles(state, className, style);
}
