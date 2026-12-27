import type { ElementType } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import type { ResponsiveValue } from "../../types/common";
import { resolveTextStyles } from "./Text.styles";

export type TextSize = "xs" | "sm" | "md" | "lg" | "xl";
export type TextWeight = "normal" | "medium" | "semibold" | "bold";
export type TextAlign = "left" | "center" | "right" | "justify" | "start" | "end";
export type TextFamily = "sans" | "mono";
export type TextTransform = "uppercase" | "lowercase" | "capitalize" | "none";
export type TextLineClamp = 1 | 2 | 3 | 4 | 5 | 6 | "none";
export type TextLineHeight = "tight" | "normal" | "relaxed";
export type TextLetterSpacing = "tight" | "normal" | "wide";

export interface TextOwnProps {
  size?: ResponsiveValue<TextSize>;
  weight?: ResponsiveValue<TextWeight>;
  align?: ResponsiveValue<TextAlign>;
  family?: ResponsiveValue<TextFamily>;
  transform?: ResponsiveValue<TextTransform>;
  lineHeight?: ResponsiveValue<TextLineHeight>;
  letterSpacing?: ResponsiveValue<TextLetterSpacing>;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  truncate?: boolean;
  lineClamp?: ResponsiveValue<TextLineClamp>;
}

export type TextProps<T extends ElementType = "p"> = TextOwnProps &
  Omit<BoxProps<T>, keyof TextOwnProps>;

function TextRoot<T extends ElementType = "p">(rawProps: TextProps<T>) {
  const {
    as,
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
  } = useComponentProps("Text", rawProps as TextProps<"p">, { size: "md" });
  const resolved = resolveTextStyles(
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
    },
    className,
    style,
  );
  return <Box as={(as ?? "p") as ElementType} {...(props as BoxProps<"div">)} {...resolved} />;
}

export const Text = TextRoot as <T extends ElementType = "p">(
  props: TextProps<T>,
) => React.ReactElement | null;
