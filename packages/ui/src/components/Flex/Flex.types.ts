import type { ElementType } from "react";
import type { Breakpoint, ResponsiveValue } from "../../types/common";
import type { BoxProps, BoxSizeValue, BoxSpace } from "../Box";

export type FlexDirection = "row" | "row-reverse" | "column" | "column-reverse";
export type FlexAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type FlexJustify = "start" | "center" | "end" | "between" | "around" | "evenly";
export type FlexAlignContent = FlexJustify | "stretch";
export type FlexWrap = "nowrap" | "wrap" | "wrap-reverse";
export type FlexGapValue = Exclude<BoxSpace, "auto">;
export type FlexResponsiveDirection = Partial<Record<Breakpoint, FlexDirection>>;
export type FlexResponsiveGap = Partial<Record<Breakpoint, FlexGapValue>>;
export type FlexDirectionProp = ResponsiveValue<FlexDirection>;
export type FlexGapProp = ResponsiveValue<FlexGapValue>;
export type FlexRatio = boolean | number;
export type FlexBasis = Exclude<BoxSizeValue, "screen"> | `${number}%`;
export type FlexAlignSelf = "auto" | FlexAlign;

export interface FlexOwnProps {
  direction?: FlexDirectionProp;
  align?: ResponsiveValue<FlexAlign>;
  justify?: ResponsiveValue<FlexJustify>;
  alignContent?: ResponsiveValue<FlexAlignContent>;
  wrap?: ResponsiveValue<FlexWrap>;
  gap?: FlexGapProp;
  rowGap?: FlexGapProp;
  columnGap?: FlexGapProp;
  inline?: boolean;
}

export type FlexProps<T extends ElementType = "div"> = FlexOwnProps &
  Omit<BoxProps<T>, keyof FlexOwnProps | "display">;

export interface FlexItemOwnProps {
  grow?: ResponsiveValue<FlexRatio>;
  shrink?: ResponsiveValue<FlexRatio>;
  basis?: ResponsiveValue<FlexBasis>;
  alignSelf?: ResponsiveValue<FlexAlignSelf>;
  order?: number;
}

export type FlexItemProps<T extends ElementType = "div"> = FlexItemOwnProps &
  Omit<BoxProps<T>, keyof FlexItemOwnProps>;
