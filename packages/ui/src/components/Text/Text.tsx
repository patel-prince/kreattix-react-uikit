import type { ElementType } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Text.module.css";

export type TextSize = "xs" | "sm" | "md" | "lg" | "xl";
export type TextWeight = "normal" | "medium" | "semibold" | "bold";
export type TextAlign = "left" | "center" | "right" | "justify";
export type TextFamily = "sans" | "mono";
export type TextTransform = "uppercase" | "lowercase" | "capitalize" | "none";
export type TextLineClamp = 1 | 2 | 3 | 4 | 5 | 6;

export interface TextOwnProps {
  size?: TextSize;
  weight?: TextWeight;
  align?: TextAlign;
  family?: TextFamily;
  transform?: TextTransform;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  truncate?: boolean;
  lineClamp?: TextLineClamp;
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
    italic,
    underline,
    strikethrough,
    truncate,
    lineClamp,
    className,
    ...props
  } = useComponentProps("Text", rawProps as TextProps<"p">, {
    size: "md",
  });

  const classes = [
    styles.text,
    size ? styles[`size-${size}`] : "",
    weight ? styles[`weight-${weight}`] : "",
    align ? styles[`align-${align}`] : "",
    family ? styles[`family-${family}`] : "",
    transform ? styles[`transform-${transform}`] : "",
    italic ? styles.italic : "",
    underline ? styles.underline : "",
    strikethrough ? styles.strikethrough : "",
    truncate ? styles.truncate : "",
    lineClamp !== undefined ? `${styles.lineClamp} ${styles[`clamp-${lineClamp}`]}` : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Box as={(as ?? "p") as ElementType} className={classes} {...(props as BoxProps<"div">)} />
  );
}

export const Text = TextRoot as <T extends ElementType = "p">(
  props: TextProps<T>,
) => React.ReactElement | null;
