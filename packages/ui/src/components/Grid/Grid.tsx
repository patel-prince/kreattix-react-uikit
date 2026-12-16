import type { CSSProperties, ElementType } from "react";
import { Box, type BoxProps, type BoxSpace } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Grid.module.css";

export type GridColumns = 1 | 2 | 3 | 4 | 5 | 6 | 12 | "none";
export type GridRows = 1 | 2 | 3 | 4 | 5 | 6 | "none";
export type GridFlow = "row" | "col" | "dense" | "row-dense" | "col-dense";
export type GridAlign = "start" | "center" | "end" | "stretch";
export type GridJustify = "start" | "center" | "end" | "stretch";
export type GridGapValue = Exclude<BoxSpace, "auto">;

export interface GridResponsiveColumns {
  xs?: GridColumns;
  sm?: GridColumns;
  md?: GridColumns;
  lg?: GridColumns;
  xl?: GridColumns;
}

export interface GridResponsiveGap {
  xs?: GridGapValue;
  sm?: GridGapValue;
  md?: GridGapValue;
  lg?: GridGapValue;
  xl?: GridGapValue;
}

export type GridColumnsProp = GridColumns | GridResponsiveColumns;
export type GridGapProp = GridGapValue | GridResponsiveGap;

export interface GridOwnProps {
  columns?: GridColumnsProp;
  rows?: GridRows;
  flow?: GridFlow;
  align?: GridAlign;
  justify?: GridJustify;
  gap?: GridGapProp;
  rowGap?: GridGapValue;
  columnGap?: GridGapValue;
  inline?: boolean;
}

export type GridProps<T extends ElementType = "div"> = GridOwnProps &
  Omit<BoxProps<T>, keyof GridOwnProps | "display">;

function isResponsive<T extends object>(val: unknown): val is T {
  return typeof val === "object" && val !== null;
}

function resolveColsCss(val?: GridColumns): string | undefined {
  if (val === undefined) return undefined;
  return val === "none" ? "none" : `repeat(${val}, minmax(0, 1fr))`;
}

function resolveGapCss(val?: GridGapValue): string | undefined {
  if (val === undefined) return undefined;
  return val === 0 ? "0px" : `var(--kx-space-${val})`;
}

function GridRoot<T extends ElementType = "div">(rawProps: GridProps<T>) {
  const {
    columns,
    rows,
    flow,
    align,
    justify,
    gap,
    rowGap,
    columnGap,
    inline,
    className,
    style,
    ...props
  } = useComponentProps("Grid", rawProps as GridProps<"div">, {
    columns: 1,
    inline: false,
  });

  const colsResp = isResponsive<GridResponsiveColumns>(columns);
  const gapResp = isResponsive<GridResponsiveGap>(gap);

  const classes = [
    inline ? styles["inline-grid"] : styles.grid,
    colsResp ? styles["cols-responsive"] : columns !== undefined ? styles[`cols-${columns}`] : "",
    rows !== undefined ? styles[`rows-${rows}`] : "",
    flow ? styles[`flow-${flow}`] : "",
    align ? styles[`align-${align}`] : "",
    justify ? styles[`justify-${justify}`] : "",
    gapResp ? styles["gap-responsive"] : gap !== undefined ? styles[`gap-${gap}`] : "",
    rowGap !== undefined ? styles[`rowGap-${rowGap}`] : "",
    columnGap !== undefined ? styles[`colGap-${columnGap}`] : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const respVars: Record<string, string | undefined> = {
    ...(colsResp
      ? {
          "--kx-grid-cols-xs": resolveColsCss(columns.xs),
          "--kx-grid-cols-sm": resolveColsCss(columns.sm),
          "--kx-grid-cols-md": resolveColsCss(columns.md),
          "--kx-grid-cols-lg": resolveColsCss(columns.lg),
          "--kx-grid-cols-xl": resolveColsCss(columns.xl),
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

  return (
    <Box
      className={classes}
      style={{ ...respVars, ...style } as CSSProperties}
      {...(props as BoxProps<"div">)}
    />
  );
}

export type GridColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "full";
export type GridRowSpan = 1 | 2 | 3 | 4 | 5 | 6 | "full";

export interface GridItemOwnProps {
  colSpan?: GridColSpan;
  rowSpan?: GridRowSpan;
}

export type GridItemProps<T extends ElementType = "div"> = GridItemOwnProps &
  Omit<BoxProps<T>, keyof GridItemOwnProps>;

function GridItem<T extends ElementType = "div">({
  colSpan,
  rowSpan,
  className,
  ...props
}: GridItemProps<T>) {
  const classes = [
    colSpan !== undefined ? styles[`colSpan-${colSpan}`] : "",
    rowSpan !== undefined ? styles[`rowSpan-${rowSpan}`] : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <Box className={classes || undefined} {...(props as BoxProps<"div">)} />;
}

export const Grid = Object.assign(GridRoot, { Item: GridItem }) as (<T extends ElementType = "div">(
  props: GridProps<T>,
) => React.ReactElement | null) & {
  Item: <T extends ElementType = "div">(props: GridItemProps<T>) => React.ReactElement | null;
};
