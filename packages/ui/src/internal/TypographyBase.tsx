import clsx from "clsx";
import type { CSSProperties, ElementType } from "react";
import { Box, type BoxProps } from "../components/Box";
import type { ResponsiveValue } from "../types/common";
import { addResponsiveStyle, isResponsive, type ResponsiveStyleState } from "../utils/style";
import {
  addTypographyClamp,
  typographySizes,
  typographyWeights,
  typographyLineHeights,
  typographyLetterSpacings,
  type TypographyLineClamp,
} from "../utils/typography";
import styles from "./TypographyBase.module.css";

export type TypographyFamily = "sans" | "mono";
export type TypographyTransform = "uppercase" | "lowercase" | "capitalize" | "none";
export type TypographyLineHeight = keyof typeof typographyLineHeights;
export type TypographyLetterSpacing = keyof typeof typographyLetterSpacings;
type TypographySize = keyof typeof typographySizes;
type TypographyWeight = keyof typeof typographyWeights;
type TypographyAlign = "left" | "center" | "right" | "justify" | "start" | "end";

export interface TypographyCommonProps {
  family?: ResponsiveValue<TypographyFamily>;
  transform?: ResponsiveValue<TypographyTransform>;
  lineHeight?: ResponsiveValue<TypographyLineHeight>;
  letterSpacing?: ResponsiveValue<TypographyLetterSpacing>;
  truncate?: boolean;
  lineClamp?: ResponsiveValue<TypographyLineClamp>;
}

export interface TypographyDecorationProps {
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
}

interface TypographyStyleProps extends TypographyCommonProps, TypographyDecorationProps {
  size?: ResponsiveValue<TypographySize>;
  weight?: ResponsiveValue<TypographyWeight>;
  align?: ResponsiveValue<TypographyAlign>;
}

interface TypographyDefaults {
  size: TypographySize;
  weight?: TypographyWeight;
  className: string;
}

type TypographyBaseProps<T extends ElementType> = TypographyStyleProps &
  Omit<BoxProps<T>, keyof TypographyStyleProps | "as"> & {
    as: T;
    typographyDefaults: TypographyDefaults;
  };

function add<T>(
  state: ResponsiveStyleState,
  key: string,
  value: ResponsiveValue<T> | undefined,
  resolve: (value: T) => string | undefined,
) {
  addResponsiveStyle(state, styles, "typography", key, value, resolve);
}

/** Internal renderer: public typography components own their semantic element and defaults. */
export function TypographyBase<T extends ElementType = "div">({
  as,
  typographyDefaults,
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
  className,
  style,
  ...props
}: TypographyBaseProps<T>) {
  const state: ResponsiveStyleState = {
    classes: [styles.typography, typographyDefaults.className],
    vars: {},
  };
  if (isResponsive(size) && size.xs === undefined)
    state.classes.push(styles["size-" + typographyDefaults.size]);
  if (isResponsive(weight) && weight.xs === undefined && typographyDefaults.weight)
    state.classes.push(styles["weight-" + typographyDefaults.weight]);
  add(
    state,
    "size",
    size ?? typographyDefaults.size,
    (value) =>
      typographySizes[value] && "calc(" + typographySizes[value] + " * var(--kx-scale, 1))",
  );
  add(state, "weight", weight ?? typographyDefaults.weight, (value) => typographyWeights[value]);
  add(state, "align", align, String);
  add(state, "family", family, (value) => "var(--kx-font-" + value + ")");
  add(state, "transform", transform, String);
  add(state, "lineHeight", lineHeight, (value) => typographyLineHeights[value]);
  add(state, "letterSpacing", letterSpacing, (value) => typographyLetterSpacings[value]);
  addTypographyClamp(state, styles, "typography", truncate, lineClamp);
  return (
    <Box
      as={as}
      {...(props as BoxProps<T>)}
      className={clsx(
        state.classes,
        italic && styles.italic,
        underline && styles.underline,
        strikethrough && styles.strikethrough,
        className,
      )}
      style={
        Object.keys(state.vars).length || style
          ? ({ ...state.vars, ...style } as CSSProperties)
          : undefined
      }
    />
  );
}
