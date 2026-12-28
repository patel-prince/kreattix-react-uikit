import type { ElementType } from "react";
import type { BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import type { ResponsiveValue } from "../../types/common";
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
import styles from "./Text.module.css";

export type TextSize = "xs" | "sm" | "md" | "lg" | "xl";
export type TextWeight = "normal" | "medium" | "semibold" | "bold";
export type TextAlign = "left" | "center" | "right" | "justify" | "start" | "end";
export type TextFamily = TypographyFamily;
export type TextTransform = TypographyTransform;
export type TextLineClamp = TypographyLineClamp;
export type TextLineHeight = TypographyLineHeight;
export type TextLetterSpacing = TypographyLetterSpacing;

export interface TextOwnProps extends TypographyCommonProps, TypographyDecorationProps {
  size?: ResponsiveValue<TextSize>;
  weight?: ResponsiveValue<TextWeight>;
  align?: ResponsiveValue<TextAlign>;
}

export type TextProps<T extends ElementType = "p"> = TextOwnProps &
  Omit<BoxProps<T>, keyof TextOwnProps>;

function TextRoot<T extends ElementType = "p">(rawProps: TextProps<T>) {
  const { as, ...props } = useComponentProps("Text", rawProps as TextProps<"p">, { size: "md" });
  return (
    <TypographyBase
      {...(props as TextProps<"div">)}
      as={as ?? "p"}
      typographyDefaults={{ size: "md", className: styles.text }}
    />
  );
}

export const Text = TextRoot as <T extends ElementType = "p">(
  props: TextProps<T>,
) => React.ReactElement | null;
