import type {
  BoxBg,
  BoxColor,
  BoxRadius,
  BoxShadow,
  BoxBorderColor,
  BoxBorderStyle,
  BoxPadding,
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
