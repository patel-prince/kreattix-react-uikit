import type { ElementType } from "react";
import type { ResponsiveValue } from "../../types/common";
import type { BoxProps } from "../Box";
import type { GridTrackCount } from "../Grid";

export type ColTrackCount =
  | GridTrackCount
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20
  | 21
  | 22
  | 23
  | 24;
export type ColSpan = ColTrackCount | "full";
export type ColOffset = 0 | Exclude<ColTrackCount, 24>;
export interface ColOwnProps {
  /** Width in tracks, clamped to the active Row column count. Defaults to full. */
  span?: ResponsiveValue<ColSpan>;
  /** Logical start offset, clamped to the remaining tracks. Defaults to 0. */
  offset?: ResponsiveValue<ColOffset>;
  /** Visual flex order. Does not change DOM or keyboard order. */
  order?: ResponsiveValue<number>;
}
export type ColProps<T extends ElementType = "div"> = ColOwnProps &
  Omit<BoxProps<T>, keyof ColOwnProps>;
