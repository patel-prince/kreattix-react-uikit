import type { ElementType } from "react";
import type { BoxProps } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import type { ResponsiveValue } from "../../types/common";
import {
  TypographyBase,
  type TypographyCommonProps,
  type TypographyFamily,
  type TypographyTransform,
  type TypographyLineHeight,
  type TypographyLetterSpacing,
} from "../../internal/TypographyBase";
import type { TypographyLineClamp } from "../../utils/typography";
import styles from "./Heading.module.css";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
export type HeadingWeight = "thin" | "regular" | "medium" | "semibold" | "bold" | "extrabold";
export type HeadingAlign = "left" | "center" | "right" | "start" | "end";
export type HeadingLineClamp = TypographyLineClamp;
export type HeadingFamily = TypographyFamily;
export type HeadingTransform = TypographyTransform;
export type HeadingLineHeight = TypographyLineHeight;
export type HeadingLetterSpacing = TypographyLetterSpacing;

export interface HeadingOwnProps extends TypographyCommonProps {
  level?: HeadingLevel;
  size?: ResponsiveValue<HeadingSize>;
  weight?: ResponsiveValue<HeadingWeight>;
  align?: ResponsiveValue<HeadingAlign>;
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
  const {
    as,
    level = 2,
    ...props
  } = useComponentProps("Heading", rawProps as HeadingProps<"h2">, {
    level: 2,
    weight: "semibold",
  });
  const resolvedLevel = level ?? 2;
  return (
    <TypographyBase
      {...(props as HeadingProps<"div">)}
      as={as ?? (("h" + resolvedLevel) as ElementType)}
      typographyDefaults={{
        size: LEVEL_TO_SIZE[resolvedLevel],
        weight: "semibold",
        className: styles.heading,
      }}
    />
  );
}

export const Heading = HeadingRoot as <T extends ElementType = "h2">(
  props: HeadingProps<T>,
) => React.ReactElement | null;
