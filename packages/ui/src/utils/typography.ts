import type { ResponsiveValue } from "../types/common";
import {
  addResponsiveStyle,
  forEachResponsiveValue,
  isResponsive,
  type ResponsiveStyleState,
} from "./style";

export const typographySizes = {
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
  "6xl": "3.75rem",
  "7xl": "4.5rem",
  "8xl": "6rem",
} as const;
export const typographyWeights = {
  thin: "300",
  normal: "400",
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
} as const;
export const typographyLineHeights = { tight: "1.25", normal: "1.5", relaxed: "1.75" } as const;
export const typographyLetterSpacings = {
  tight: "-0.025em",
  normal: "0em",
  wide: "0.05em",
} as const;
export type TypographyLineClamp = 1 | 2 | 3 | 4 | 5 | 6 | "none";
export function addTypographyClamp(
  state: ResponsiveStyleState,
  styles: Record<string, string>,
  namespace: string,
  truncate: boolean | undefined,
  lineClamp: ResponsiveValue<TypographyLineClamp> | undefined,
) {
  if (
    truncate &&
    (lineClamp === undefined || (isResponsive(lineClamp) && lineClamp.xs === undefined))
  )
    state.classes.push(styles.truncate);
  if (isResponsive(lineClamp)) {
    addResponsiveStyle(state, styles, namespace, "clamp", lineClamp, String);
    forEachResponsiveValue(lineClamp, (bp, value) => {
      state.vars["--kx-" + namespace + "-clamp-display-" + bp] =
        value === "none" ? "block" : "-webkit-box";
      state.vars["--kx-" + namespace + "-clamp-overflow-" + bp] =
        value === "none" ? "visible" : "hidden";
    });
  } else if (lineClamp !== undefined) {
    state.classes.push(styles["clamp-" + lineClamp]);
    if (lineClamp !== "none") state.classes.push(styles.lineClamp);
  }
}
