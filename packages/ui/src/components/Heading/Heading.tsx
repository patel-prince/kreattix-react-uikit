import type { ElementType } from "react";
import { Box, type BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Heading.module.css";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
export type HeadingWeight = "medium" | "semibold" | "bold" | "extrabold";
export type HeadingAlign = "left" | "center" | "right";
export type HeadingLineClamp = 1 | 2 | 3;

export interface HeadingOwnProps {
  level?: HeadingLevel;
  size?: HeadingSize;
  weight?: HeadingWeight;
  align?: HeadingAlign;
  truncate?: boolean;
  lineClamp?: HeadingLineClamp;
}

export type HeadingProps<T extends ElementType = "h2"> = HeadingOwnProps &
  Omit<BoxProps<T>, keyof HeadingOwnProps>;

const LEVEL_TO_SIZE: Record<HeadingLevel, HeadingSize> = {
  1: "3xl",
  2: "2xl",
  3: "xl",
  4: "lg",
  5: "md",
  6: "sm",
};

function HeadingRoot<T extends ElementType = "h2">(rawProps: HeadingProps<T>) {
  const { as, level, size, weight, align, truncate, lineClamp, className, ...props } =
    useComponentProps("Heading", rawProps as HeadingProps<"h2">, {
      level: 2,
      weight: "bold",
    });

  const resolvedLevel = level ?? 2;
  const resolvedSize = size ?? LEVEL_TO_SIZE[resolvedLevel];
  const Tag = (as ?? (`h${resolvedLevel}` as ElementType)) as ElementType;

  const classes = [
    styles.heading,
    styles[`size-${resolvedSize}`],
    weight ? styles[`weight-${weight}`] : "",
    align ? styles[`align-${align}`] : "",
    truncate ? styles.truncate : "",
    lineClamp !== undefined ? `${styles.lineClamp} ${styles[`clamp-${lineClamp}`]}` : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <Box as={Tag} className={classes} {...(props as BoxProps<"div">)} />;
}

export const Heading = HeadingRoot as <T extends ElementType = "h2">(
  props: HeadingProps<T>,
) => React.ReactElement | null;
