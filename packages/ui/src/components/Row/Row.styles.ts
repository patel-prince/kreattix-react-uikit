import clsx from "clsx";
import type { CSSProperties } from "react";
import type { ResponsiveValue } from "../../types/common";
import {
  addResponsiveStyle,
  isResponsive,
  resolveSpacingCss,
  type ResponsiveStyleState,
} from "../../utils/style";
import { resolveFlexStyles } from "../Flex/Flex.styles";
import type { FlexGapValue } from "../Flex";
import type { RowOwnProps } from "./Row.types";
import type { ColOwnProps, ColSpan } from "../Col/Col.types";
import styles from "./Row.module.css";

function addStyle<T>(
  state: ResponsiveStyleState,
  key: string,
  value: ResponsiveValue<T> | undefined,
  resolve: (value: T) => string | undefined,
) {
  if (value === undefined) return;
  addResponsiveStyle(
    state,
    styles,
    "rowcol",
    key,
    isResponsive(value) ? value : { xs: value },
    resolve,
  );
}

function integer(value: number, min: number, max = Infinity): string | undefined {
  return Number.isInteger(value) && value >= min && value <= max ? String(value) : undefined;
}
const GUTTERS = new Set<FlexGapValue>([0, 1, 2, 3, 4, 5, 6, 8, 10, 12]);
function gutterValue(value: FlexGapValue): string | undefined {
  return GUTTERS.has(value) ? resolveSpacingCss(value) : undefined;
}
function spanValue(value: ColSpan): string | undefined {
  return value === "full" ? "var(--kx-row-columns, 12)" : integer(value, 1, 24);
}

function merge(state: ResponsiveStyleState, className?: string, style?: CSSProperties) {
  return {
    className: clsx(state.classes, className),
    style:
      Object.keys(state.vars).length || style
        ? ({ ...state.vars, ...style } as CSSProperties)
        : undefined,
  };
}

export function resolveRowStyles(
  { columns, gutter, align, justify }: RowOwnProps,
  className?: string,
  style?: CSSProperties,
) {
  const state: ResponsiveStyleState = { classes: [styles.row], vars: {} };
  addStyle(state, "columns", columns, (value) =>
    value === 12 || value === 24 ? String(value) : undefined,
  );
  addStyle(state, "gutter", gutter, gutterValue);
  const root = merge(state, className, style);
  return resolveFlexStyles(
    { direction: "row", wrap: "wrap", align, justify },
    root.className,
    root.style,
  );
}
export function resolveColStyles(
  { span, offset, order }: ColOwnProps,
  className?: string,
  style?: CSSProperties,
) {
  const state: ResponsiveStyleState = { classes: [styles.col], vars: {} };
  addStyle(state, "span", span, spanValue);
  addStyle(state, "offset", offset, (value) => integer(value, 0, 23));
  addStyle(state, "order", order, (value) => (Number.isInteger(value) ? String(value) : undefined));
  return merge(state, className, style);
}
