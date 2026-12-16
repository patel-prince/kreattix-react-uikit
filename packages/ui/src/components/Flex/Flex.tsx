import type { CSSProperties, ElementType } from "react";
import { Box, type BoxProps, type BoxSpace } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Flex.module.css";

export type FlexDirection = "row" | "row-reverse" | "column" | "column-reverse";
export type FlexAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type FlexJustify = "start" | "center" | "end" | "between" | "around" | "evenly";
export type FlexWrap = "nowrap" | "wrap" | "wrap-reverse";
export type FlexGapValue = Exclude<BoxSpace, "auto">;

export interface FlexResponsiveDirection {
  xs?: FlexDirection;
  sm?: FlexDirection;
  md?: FlexDirection;
  lg?: FlexDirection;
  xl?: FlexDirection;
}

export interface FlexResponsiveGap {
  xs?: FlexGapValue;
  sm?: FlexGapValue;
  md?: FlexGapValue;
  lg?: FlexGapValue;
  xl?: FlexGapValue;
}

export type FlexDirectionProp = FlexDirection | FlexResponsiveDirection;
export type FlexGapProp = FlexGapValue | FlexResponsiveGap;

export interface FlexOwnProps {
  direction?: FlexDirectionProp;
  align?: FlexAlign;
  justify?: FlexJustify;
  wrap?: FlexWrap;
  gap?: FlexGapProp;
  rowGap?: FlexGapValue;
  columnGap?: FlexGapValue;
  inline?: boolean;
}

export type FlexProps<T extends ElementType = "div"> = FlexOwnProps &
  Omit<BoxProps<T>, keyof FlexOwnProps | "display">;

function isResponsive<T extends object>(val: unknown): val is T {
  return typeof val === "object" && val !== null;
}

function resolveGapCss(val?: FlexGapValue): string | undefined {
  if (val === undefined) return undefined;
  return val === 0 ? "0px" : `var(--kx-space-${val})`;
}

function FlexRoot<T extends ElementType = "div">(rawProps: FlexProps<T>) {
  const {
    direction,
    align,
    justify,
    wrap,
    gap,
    rowGap,
    columnGap,
    inline,
    className,
    style,
    ...props
  } = useComponentProps("Flex", rawProps as FlexProps<"div">, {
    direction: "row",
    inline: false,
  });

  const dirResp = isResponsive<FlexResponsiveDirection>(direction);
  const gapResp = isResponsive<FlexResponsiveGap>(gap);

  const classes = [
    dirResp ? styles["direction-responsive"] : styles[`direction-${direction}`],
    align ? styles[`align-${align}`] : "",
    justify ? styles[`justify-${justify}`] : "",
    wrap ? styles[`wrap-${wrap}`] : "",
    gapResp ? styles["gap-responsive"] : gap !== undefined ? styles[`gap-${gap}`] : "",
    rowGap !== undefined ? styles[`rowGap-${rowGap}`] : "",
    columnGap !== undefined ? styles[`colGap-${columnGap}`] : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const respVars: Record<string, string | undefined> = {
    ...(dirResp
      ? {
          "--kx-fd-xs": direction.xs,
          "--kx-fd-sm": direction.sm,
          "--kx-fd-md": direction.md,
          "--kx-fd-lg": direction.lg,
          "--kx-fd-xl": direction.xl,
        }
      : {}),
    ...(gapResp
      ? {
          "--kx-gap-xs": resolveGapCss(gap.xs),
          "--kx-gap-sm": resolveGapCss(gap.sm),
          "--kx-gap-md": resolveGapCss(gap.md),
          "--kx-gap-lg": resolveGapCss(gap.lg),
          "--kx-gap-xl": resolveGapCss(gap.xl),
        }
      : {}),
  };

  const definedVars = Object.fromEntries(
    Object.entries(respVars).filter(([, v]) => v !== undefined),
  );
  const mergedStyle: CSSProperties | undefined =
    Object.keys(definedVars).length > 0 || style ? { ...definedVars, ...style } : undefined;

  return (
    <Box
      {...(props as BoxProps<"div">)}
      display={inline ? "inline-flex" : "flex"}
      className={classes || undefined}
      style={mergedStyle}
    />
  );
}

export interface FlexItemOwnProps {
  grow?: boolean | 0 | 1;
  shrink?: boolean | 0 | 1;
  basis?: "auto" | "full" | 0;
  alignSelf?: "auto" | FlexAlign;
  order?: number;
}

export type FlexItemProps<T extends ElementType = "div"> = FlexItemOwnProps &
  Omit<BoxProps<T>, keyof FlexItemOwnProps>;

function FlexItem<T extends ElementType = "div">({
  grow,
  shrink,
  basis,
  alignSelf,
  order,
  className,
  style,
  ...props
}: FlexItemProps<T>) {
  const growVal = grow === true ? 1 : grow === false ? 0 : grow;
  const shrinkVal = shrink === true ? 1 : shrink === false ? 0 : shrink;

  const classes = [
    growVal !== undefined ? styles[`grow-${growVal}`] : "",
    shrinkVal !== undefined ? styles[`shrink-${shrinkVal}`] : "",
    basis !== undefined ? styles[`basis-${basis}`] : "",
    alignSelf ? styles[`alignSelf-${alignSelf}`] : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: CSSProperties | undefined =
    order !== undefined || style
      ? { ...(order !== undefined ? { order } : {}), ...style }
      : undefined;

  return (
    <Box {...(props as BoxProps<"div">)} className={classes || undefined} style={mergedStyle} />
  );
}

export const Flex = Object.assign(FlexRoot, { Item: FlexItem });
