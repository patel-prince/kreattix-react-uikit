import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Radius, SemanticColor, Size } from "../../types/common";
import { useComponentProps } from "../ThemeProvider";
import styles from "./Badge.module.css";

export type BadgeVariant = "solid" | "soft" | "outline" | "subtle";
export type BadgeColor = SemanticColor;
export type BadgeSize = Size;
export type BadgeRadius = Radius;

export interface BadgeOwnProps {
  variant?: BadgeVariant;
  color?: BadgeColor;
  size?: BadgeSize;
  radius?: BadgeRadius;
  dot?: boolean;
}

export type BadgeProps = BadgeOwnProps & Omit<ComponentProps<"span">, keyof BadgeOwnProps>;

export function Badge(rawProps: BadgeProps) {
  const { variant, color, size, radius, dot, className, children, ...props } = useComponentProps(
    "Badge",
    rawProps,
    {
      variant: "soft",
      color: "primary",
      size: "md",
      radius: "full",
      dot: false,
    },
  );

  const classes = clsx(
    styles.badge,
    styles[`variant-${variant}`],
    styles[`color-${color}`],
    styles[`size-${size}`],
    styles[`radius-${radius}`],
    className,
  );

  return (
    <span className={classes} {...props}>
      {dot ? <span className={styles.dot} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
