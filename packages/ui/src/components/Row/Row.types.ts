import type { ElementType } from "react";
import type { ResponsiveValue } from "../../types/common";
import type { BoxProps } from "../Box";
import type { FlexGapProp, FlexOwnProps } from "../Flex";

export type RowColumns = 12 | 24;
export type RowColumnsProp = ResponsiveValue<RowColumns>;

export interface RowOwnProps extends Pick<FlexOwnProps, "align" | "justify"> {
  /** Number of equal tracks, mobile-first. Defaults to 12. */
  columns?: RowColumnsProp;
  /** The shared spacing scale, applied to both horizontal and vertical gaps. */
  gutter?: FlexGapProp;
}

export type RowProps<T extends ElementType = "div"> = RowOwnProps &
  Omit<BoxProps<T>, keyof RowOwnProps | "display">;
