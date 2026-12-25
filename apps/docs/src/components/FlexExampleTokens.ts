import type {
  FlexAlign,
  FlexDirection,
  FlexGapValue,
  FlexJustify,
  FlexWrap,
} from "@kreattix/react-ui";

export const DIRECTIONS: FlexDirection[] = ["row", "row-reverse", "column", "column-reverse"];
export const ALIGNS: FlexAlign[] = ["start", "center", "end", "stretch", "baseline"];
export const JUSTIFIES: FlexJustify[] = ["start", "center", "end", "between", "around", "evenly"];
export const WRAPS: FlexWrap[] = ["nowrap", "wrap", "wrap-reverse"];
export const GAPS: FlexGapValue[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];
