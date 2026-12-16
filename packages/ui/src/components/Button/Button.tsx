import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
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

export function Button({
  variant = "solid",
  color = "primary",
  size = "md",
  radius = "md",
  loading = false,
  loadingIcon,
  loadingText,
  fullWidth = false,
  icon,
  iconPosition = "start",
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[size],
    styles[`radius-${radius}`],
    styles[`${variant}-${color}`],
    fullWidth ? styles.fullWidth : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <BaseButton
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
      {...props}
    >
      {loading &&
        (loadingIcon ? (
          <span className={styles.loadingIcon} aria-hidden="true">
            {loadingIcon}
          </span>
        ) : (
          <span className={styles.spinner} aria-hidden="true" />
        ))}
      {!loading && icon && iconPosition === "start" && icon}
      {loading && loadingText ? (
        <span className={styles.loadingDots}>{loadingText}</span>
      ) : (
        children
      )}
      {!loading && icon && iconPosition === "end" && icon}
    </BaseButton>
  );
}
