import clsx from "clsx";
import type { ComponentProps } from "react";
import type { BoxColor } from "../Box";
import { useComponentProps } from "../ThemeProvider";
import type { Breakpoint, ResponsiveValue } from "../../types/common";
import { forEachResponsiveValue, isResponsive } from "../../utils/style";
import {
  TypographyBase,
  type TypographyCommonProps,
  type TypographyFamily,
  type TypographyTransform,
  type TypographyLineHeight,
  type TypographyLetterSpacing,
} from "../../internal/TypographyBase";
import styles from "./Label.module.css";

const LABEL_SIZE_TOKENS = { sm: "xs", md: "sm", lg: "md" } as const;
const DEFAULT_SIZE = "md";

export type LabelSize = keyof typeof LABEL_SIZE_TOKENS;
export type LabelIndicator = "required" | "optional" | "none";
type LabelSizeToken = (typeof LABEL_SIZE_TOKENS)[LabelSize];
export type LabelWeight = "normal" | "medium" | "semibold" | "bold";
export type LabelAlign = "left" | "center" | "right" | "start" | "end";
export type LabelFamily = TypographyFamily;
export type LabelTransform = TypographyTransform;
export type LabelLineHeight = TypographyLineHeight;
export type LabelLetterSpacing = TypographyLetterSpacing;

function resolveLabelSize(size: ResponsiveValue<LabelSize>): ResponsiveValue<LabelSizeToken> {
  if (!isResponsive(size)) return LABEL_SIZE_TOKENS[size];
  const resolved: Partial<Record<Breakpoint, LabelSizeToken>> = {};
  forEachResponsiveValue(size, (breakpoint, value) => {
    resolved[breakpoint] = LABEL_SIZE_TOKENS[value];
  });
  return resolved;
}

export interface LabelOwnProps extends Pick<
  TypographyCommonProps,
  "family" | "transform" | "lineHeight" | "letterSpacing"
> {
  size?: ResponsiveValue<LabelSize>;
  weight?: ResponsiveValue<LabelWeight>;
  align?: ResponsiveValue<LabelAlign>;
  color?: BoxColor;
  /** Visual state only. Mark the associated control required separately. */
  required?: boolean;
  /** Choose which field state receives a visual indicator. */
  indicator?: LabelIndicator;
  /** Optional-field indicator text, including any desired punctuation. */
  optionalText?: string;
  /** Visual state only. Disable the associated control separately. */
  disabled?: boolean;
}

export type LabelProps = LabelOwnProps & Omit<ComponentProps<"label">, keyof LabelOwnProps>;

export function Label(rawProps: LabelProps) {
  const {
    size,
    required,
    indicator,
    optionalText,
    disabled,
    color,
    children,
    className,
    ...props
  } = useComponentProps("Label", rawProps, {
    size: DEFAULT_SIZE,
    weight: "medium",
    required: false,
    indicator: "required",
    optionalText: "(optional)",
    disabled: false,
  });

  return (
    <TypographyBase
      {...props}
      as="label"
      size={resolveLabelSize(size)}
      color={color ?? (disabled ? "muted" : "text")}
      className={clsx(disabled && styles.disabled, className)}
      typographyDefaults={{
        size: LABEL_SIZE_TOKENS[DEFAULT_SIZE],
        weight: "medium",
        className: styles.label,
      }}
    >
      {children}
      {indicator === "required" && required && (
        <span className={styles.required} aria-hidden="true">
          *
        </span>
      )}
      {indicator === "optional" && !required && optionalText && (
        <>
          {" "}
          <span className={styles.optional}>{optionalText}</span>
        </>
      )}
    </TypographyBase>
  );
}
