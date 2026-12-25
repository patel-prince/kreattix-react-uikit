import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
import type { Breakpoint, ResponsiveValue } from "../../types/common";

export type BoxPadding = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;
export type BoxPaddingProp = ResponsiveValue<BoxPadding>;
export type BoxSpace = BoxPadding | "auto";
export type BoxResponsiveSpace = Partial<Record<Breakpoint, BoxSpace>>;
export type BoxSpaceProp = ResponsiveValue<BoxSpace>;
export type BoxSemanticBg = "success" | "warning" | "danger" | "info";
export type BoxBg =
  | "body"
  | "surface"
  | "surface-subtle"
  | "primary"
  | "primary-subtle"
  | "transparent"
  | BoxSemanticBg
  | `${BoxSemanticBg}-subtle`;
export type BoxColor =
  | "text"
  | "muted"
  | "primary"
  | BoxSemanticBg
  | "inverse"
  | `${"primary" | BoxSemanticBg}-text`;
export type BoxRadius = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
export type BoxShadow = "none" | "sm" | "md" | "lg";
export type BoxDisplay =
  | "block"
  | "inline"
  | "inline-block"
  | "flex"
  | "inline-flex"
  | "grid"
  | "inline-grid"
  | "none";
export type BoxOverflow = "auto" | "hidden" | "scroll" | "visible";
export type BoxPosition = "static" | "relative" | "absolute" | "fixed" | "sticky";
export type BoxInset = 0 | "auto";
export type BoxZIndex = 0 | 10 | 20 | 30 | 40 | 50 | "auto" | "dropdown" | "modal" | "toast";
export type BoxBorderWidth = "thin" | "medium" | "thick";
export type BoxBorderColor = "primary" | BoxSemanticBg | "neutral" | "transparent";
export type BoxBorderStyle = "solid" | "dashed" | "dotted" | "none";
export type BoxCursor = "default" | "pointer" | "text" | "move" | "grab" | "not-allowed" | "wait";
export type BoxTextAlign = "start" | "center" | "end" | "justify";
export type BoxSizeValue =
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | 1000
  | "screen"
  | "full"
  | "auto"
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl";
export type BoxMaxSizeValue = Exclude<BoxSizeValue, "auto"> | "none";

export interface BoxOwnProps<T extends ElementType = "div"> {
  as?: T;
  asChild?: boolean;
  p?: BoxPaddingProp;
  px?: BoxPaddingProp;
  py?: BoxPaddingProp;
  pt?: BoxPaddingProp;
  pr?: BoxPaddingProp;
  pb?: BoxPaddingProp;
  pl?: BoxPaddingProp;
  ps?: BoxPaddingProp;
  pe?: BoxPaddingProp;
  m?: BoxSpaceProp;
  mx?: BoxSpaceProp;
  my?: BoxSpaceProp;
  mt?: BoxSpaceProp;
  mr?: BoxSpaceProp;
  mb?: BoxSpaceProp;
  ml?: BoxSpaceProp;
  ms?: BoxSpaceProp;
  me?: BoxSpaceProp;
  bg?: BoxBg;
  color?: BoxColor;
  radius?: BoxRadius;
  shadow?: BoxShadow;
  border?: boolean;
  borderTop?: boolean;
  borderRight?: boolean;
  borderBottom?: boolean;
  borderLeft?: boolean;
  /** Logical start border. It flips side in RTL. */
  borderStart?: boolean;
  /** Logical end border. It flips side in RTL. */
  borderEnd?: boolean;
  borderColor?: BoxBorderColor;
  borderStyle?: BoxBorderStyle;
  borderWidth?: BoxBorderWidth;
  position?: BoxPosition;
  top?: BoxInset;
  right?: BoxInset;
  bottom?: BoxInset;
  left?: BoxInset;
  inset?: BoxInset;
  zIndex?: BoxZIndex;
  display?: ResponsiveValue<BoxDisplay>;
  overflow?: BoxOverflow;
  overflowX?: BoxOverflow;
  overflowY?: BoxOverflow;
  w?: ResponsiveValue<BoxSizeValue>;
  h?: ResponsiveValue<BoxSizeValue>;
  minW?: ResponsiveValue<BoxSizeValue>;
  maxW?: ResponsiveValue<BoxMaxSizeValue>;
  minH?: ResponsiveValue<BoxSizeValue>;
  maxH?: ResponsiveValue<BoxMaxSizeValue>;
  cursor?: BoxCursor;
  textAlign?: BoxTextAlign;
  /** Hide the content for sighted users but keep it for screen readers. */
  visuallyHidden?: boolean;
  children?: ReactNode;
}

export type BoxProps<T extends ElementType = "div"> = BoxOwnProps<T> &
  Omit<ComponentPropsWithRef<T>, keyof BoxOwnProps<T>>;
