import type {
  BoxBg,
  BoxColor,
  BoxRadius,
  BoxShadow,
  BoxBorderColor,
  BoxBorderStyle,
  BoxPadding,
  BoxPosition,
  BoxZIndex,
  BoxDisplay,
  BoxCursor,
  BoxTextAlign,
} from "@kreattix/react-ui";

export const BGS: BoxBg[] = [
  "body",
  "surface",
  "surface-subtle",
  "primary",
  "primary-subtle",
  "transparent",
  "success",
  "success-subtle",
  "warning",
  "warning-subtle",
  "danger",
  "danger-subtle",
  "info",
  "info-subtle",
];
export const COLORS: BoxColor[] = [
  "text",
  "muted",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "inverse",
  "primary-text",
  "success-text",
  "warning-text",
  "danger-text",
  "info-text",
];
export const RAW_STATUS_COLORS: readonly BoxColor[] = [
  "primary",
  "success",
  "warning",
  "danger",
  "info",
];
export const RADII: BoxRadius[] = ["none", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "full"];
export const SHADOWS: BoxShadow[] = ["none", "sm", "md", "lg"];
export const BORDER_COLORS: BoxBorderColor[] = [
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "neutral",
  "transparent",
];
export const BORDER_STYLES: BoxBorderStyle[] = ["solid", "dashed", "dotted", "none"];
export const BORDER_WIDTHS = [
  ["thin", 1],
  ["medium", 2],
  ["thick", 4],
] as const;
export const BORDER_SIDES = [
  ["border", "All sides"],
  ["borderTop", "Top (physical)"],
  ["borderRight", "Right (physical)"],
  ["borderBottom", "Bottom (physical)"],
  ["borderLeft", "Left (physical)"],
  ["borderStart", "Start (logical)"],
  ["borderEnd", "End (logical)"],
] as const;
export const SPACES: BoxPadding[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];

export const PADDING_DEMOS = [
  ["p", "All sides"],
  ["px", "Inline axis"],
  ["py", "Block axis"],
  ["pt", "Top"],
  ["pr", "Right (physical)"],
  ["pb", "Bottom"],
  ["pl", "Left (physical)"],
  ["ps", "Start (logical)"],
  ["pe", "End (logical)"],
] as const;

export const MARGIN_DEMOS = [
  ["m", "All sides"],
  ["mx", "Inline axis"],
  ["my", "Block axis"],
  ["mt", "Top"],
  ["mr", "Right (physical)"],
  ["mb", "Bottom"],
  ["ml", "Left (physical)"],
  ["ms", "Start (logical)"],
  ["me", "End (logical)"],
] as const;

export const SIZE_PIXEL_TOKENS = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
] as const;
export const SIZE_NAMED_TOKENS = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export const OVERFLOW_VALUES = ["auto", "hidden", "scroll", "visible"] as const;

export const POSITION_MODES: BoxPosition[] = ["static", "relative", "absolute", "fixed", "sticky"];
export const SIDES = ["top", "right", "bottom", "left"] as const;
export const Z_VALUES: BoxZIndex[] = ["auto", 0, 10, 20, 30, 40, 50, "dropdown", "modal", "toast"];

export const DISPLAYS: BoxDisplay[] = [
  "block",
  "inline",
  "inline-block",
  "flex",
  "inline-flex",
  "grid",
  "inline-grid",
  "none",
];
export const CURSORS: BoxCursor[] = [
  "default",
  "pointer",
  "text",
  "move",
  "grab",
  "not-allowed",
  "wait",
];
export const TEXT_ALIGNS: BoxTextAlign[] = ["start", "center", "end", "justify"];
