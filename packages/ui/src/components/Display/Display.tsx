import type { ElementType } from "react";
import type { BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import type { Breakpoint, ResponsiveValue } from "../../types/common";
import { forEachResponsiveValue, isResponsive } from "../../utils/style";
import {
  TypographyBase,
  type TypographyCommonProps,
  type TypographyDecorationProps,
  type TypographyFamily,
  type TypographyTransform,
  type TypographyLineHeight,
  type TypographyLetterSpacing,
} from "../../internal/TypographyBase";
import type { TypographyLineClamp } from "../../utils/typography";
import styles from "./Display.module.css";

const DISPLAY_SIZE_TOKENS = {
  1: "4xl",
  2: "5xl",
  3: "6xl",
  4: "7xl",
  5: "8xl",
} as const;
const DEFAULT_SIZE = 2;

export type DisplaySize = keyof typeof DISPLAY_SIZE_TOKENS;
type DisplaySizeToken = (typeof DISPLAY_SIZE_TOKENS)[DisplaySize];

function resolveDisplaySize(size: ResponsiveValue<DisplaySize>): ResponsiveValue<DisplaySizeToken> {
  if (!isResponsive(size)) return DISPLAY_SIZE_TOKENS[size];
  const resolved: Partial<Record<Breakpoint, DisplaySizeToken>> = {};
  forEachResponsiveValue(size, (breakpoint, value) => {
    resolved[breakpoint] = DISPLAY_SIZE_TOKENS[value];
  });
  return resolved;
}
export type DisplayWeight = "thin" | "regular" | "medium" | "semibold" | "bold" | "extrabold";
export type DisplayAlign = "left" | "center" | "right" | "start" | "end";
export type DisplayFamily = TypographyFamily;
export type DisplayTransform = TypographyTransform;
export type DisplayLineHeight = TypographyLineHeight;
export type DisplayLetterSpacing = TypographyLetterSpacing;
export type DisplayLineClamp = TypographyLineClamp;

export interface DisplayOwnProps extends TypographyCommonProps, TypographyDecorationProps {
  size?: ResponsiveValue<DisplaySize>;
  weight?: ResponsiveValue<DisplayWeight>;
  align?: ResponsiveValue<DisplayAlign>;
}

export type DisplayProps<T extends ElementType = "div"> = DisplayOwnProps &
  Omit<BoxProps<T>, keyof DisplayOwnProps>;

function DisplayRoot<T extends ElementType = "div">(rawProps: DisplayProps<T>) {
  const { as, size, ...props } = useComponentProps("Display", rawProps as DisplayProps<"div">, {
    size: DEFAULT_SIZE,
    weight: "bold",
  });
  return (
    <TypographyBase
      {...props}
      as={as ?? "div"}
      size={resolveDisplaySize(size)}
      typographyDefaults={{
        size: DISPLAY_SIZE_TOKENS[DEFAULT_SIZE],
        weight: "bold",
        className: styles.display,
      }}
    />
  );
}

export const Display = DisplayRoot as <T extends ElementType = "div">(
  props: DisplayProps<T>,
) => React.ReactElement | null;
