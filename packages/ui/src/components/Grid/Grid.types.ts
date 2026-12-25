import type { ElementType } from "react";
import type { Breakpoint, ResponsiveValue } from "../../types/common";
import type { BoxProps, BoxSpace } from "../Box";

export type GridTrackCount = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type GridColumns = GridTrackCount | "none";
export type GridRows = GridTrackCount | "none";
export type GridFlow = "row" | "col" | "dense" | "row-dense" | "col-dense";
export type GridAlign = "start" | "center" | "end" | "stretch";
export type GridJustify = GridAlign;
export type GridContentAlign = GridAlign | "between" | "around" | "evenly";
export type GridSelfAlign = GridAlign | "auto";
export type GridLine = number | "auto";
/** CSS grid track list, e.g. "120px 1fr", "minmax(0, 1fr)", or "none". */
export type GridTrackTemplate = string;
export type GridGapValue = Exclude<BoxSpace, "auto">;
export type GridResponsiveColumns = Partial<Record<Breakpoint, GridColumns>>;
export type GridResponsiveRows = Partial<Record<Breakpoint, GridRows>>;
export type GridResponsiveGap = Partial<Record<Breakpoint, GridGapValue>>;
export type GridColumnsProp = ResponsiveValue<GridColumns>;
export type GridRowsProp = ResponsiveValue<GridRows>;
export type GridGapProp = ResponsiveValue<GridGapValue>;

export interface GridOwnProps {
  columns?: GridColumnsProp;
  rows?: GridRowsProp;
  flow?: ResponsiveValue<GridFlow>;
  align?: ResponsiveValue<GridAlign>;
  justify?: ResponsiveValue<GridJustify>;
  alignContent?: ResponsiveValue<GridContentAlign>;
  justifyContent?: ResponsiveValue<GridContentAlign>;
  templateColumns?: ResponsiveValue<GridTrackTemplate>;
  templateRows?: ResponsiveValue<GridTrackTemplate>;
  autoRows?: ResponsiveValue<GridTrackTemplate>;
  autoColumns?: ResponsiveValue<GridTrackTemplate>;
  gap?: GridGapProp;
  rowGap?: GridGapProp;
  columnGap?: GridGapProp;
  inline?: boolean;
}
export type GridProps<T extends ElementType = "div"> = GridOwnProps &
  Omit<BoxProps<T>, keyof GridOwnProps | "display">;

export type GridColSpan = GridTrackCount | "full";
export type GridRowSpan = GridTrackCount | "full";
export interface GridItemOwnProps {
  colSpan?: ResponsiveValue<GridColSpan>;
  rowSpan?: ResponsiveValue<GridRowSpan>;
  colStart?: ResponsiveValue<GridLine>;
  colEnd?: ResponsiveValue<GridLine>;
  rowStart?: ResponsiveValue<GridLine>;
  rowEnd?: ResponsiveValue<GridLine>;
  alignSelf?: ResponsiveValue<GridSelfAlign>;
  justifySelf?: ResponsiveValue<GridSelfAlign>;
}
export type GridItemProps<T extends ElementType = "div"> = GridItemOwnProps &
  Omit<BoxProps<T>, keyof GridItemOwnProps>;
