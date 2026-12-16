import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useComponentProps, useTheme } from "../ThemeProvider";
import styles from "./Button.module.css";

export type ButtonVariant = "solid" | "outline" | "ghost";
export type ButtonColor = "primary" | "success" | "warning" | "danger" | "info" | "neutral";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonRadius = "none" | "sm" | "md" | "lg" | "full";
export type ButtonIconPosition = "start" | "end";

export interface ButtonProps extends Omit<ComponentPropsWithoutRef<typeof BaseButton>, "color"> {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  radius?: ButtonRadius;
  loading?: boolean;
  loadingIcon?: ReactNode;
  loadingText?: ReactNode;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
}

export function Button(rawProps: ButtonProps) {
  const {
    variant,
    color,
    size,
    radius,
    loading,
    loadingIcon,
    loadingText,
    fullWidth,
    icon,
    iconPosition,
    disabled,
    className,
    children,
    ...props
  } = useComponentProps("Button", rawProps, {
    variant: "solid",
    color: "primary",
    size: "md",
    radius: "md",
    iconPosition: "start",
    loading: false,
    fullWidth: false,
  });

  const { components } = useTheme();
  const hasExplicitRadius =
    rawProps.radius !== undefined || components?.Button?.defaultProps?.radius !== undefined;

  const classes = [
    styles.button,
    styles[size],
    hasExplicitRadius ? styles[`radius-${radius}`] : "",
    styles[`${variant}-${color}`],
    fullWidth ? styles.fullWidth : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <BaseButton
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
    >
      {loading &&
        (loadingIcon ? (
          <span className={styles.loadingIcon} aria-hidden="true">
            {loadingIcon}
          </span>
        ) : (
          <span className={styles.spinner} aria-hidden="true" />
        ))}
      {!loading && icon && iconPosition === "start" && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {loading && loadingText ? (
        <span className={styles.loadingDots}>{loadingText}</span>
      ) : (
        children
      )}
      {!loading && icon && iconPosition === "end" && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
    </BaseButton>
  );
}
